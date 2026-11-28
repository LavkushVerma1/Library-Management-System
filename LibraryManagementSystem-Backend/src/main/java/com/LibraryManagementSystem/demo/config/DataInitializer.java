package com.LibraryManagementSystem.demo.config;

import com.LibraryManagementSystem.demo.model.Member;
import com.LibraryManagementSystem.demo.model.Role;
import com.LibraryManagementSystem.demo.repository.MemberRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * On every startup:
 *   1. Migrates passwords/roles from the old app_users table into members
 *      and re-links borrow records to member profiles.
 *   2. Initializes availability for older books.
 *   3. Creates the first ADMIN member if none exists yet.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbc;
    private final String adminName;
    private final String adminEmail;
    private final String adminPassword;

    public DataInitializer(
            MemberRepository memberRepository,
            PasswordEncoder passwordEncoder,
            JdbcTemplate jdbc,
            @Value("${app.admin.name:Librarian}") String adminName,
            @Value("${app.admin.email:admin@library.com}") String adminEmail,
            @Value("${app.admin.password:Admin@123}") String adminPassword) {

        this.memberRepository = memberRepository;
        this.passwordEncoder = passwordEncoder;
        this.jdbc = jdbc;
        this.adminName = adminName;
        this.adminEmail = adminEmail.trim().toLowerCase();
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) {

        // ----------------------------------------------------------------
        // Step 1: One-time password migration from app_users → members
        // Copy password + role for every member whose password is still NULL
        // but whose email exists in the old app_users table.
        // ----------------------------------------------------------------
        migrateAppUsers();
        migrateBorrowRecordMemberForeignKey();

        initializeBookAvailability();

        // ----------------------------------------------------------------
        // Step 2: Ensure at least one ADMIN member exists
        // ----------------------------------------------------------------
        ensureAdminExists();
    }

    private void migrateAppUsers() {

        // Check whether the old app_users table still exists
        boolean appUsersExists = Boolean.TRUE.equals(
                jdbc.queryForObject(
                        "SELECT COUNT(*) > 0 FROM information_schema.tables "
                                + "WHERE table_schema = DATABASE() AND table_name = 'app_users'",
                        Boolean.class));

        if (!appUsersExists) {
            return; // already migrated and table dropped; nothing to do
        }

        // Copy password + role from app_users into members, row by row,
        // but only where the member has no password yet.
        int migrated = jdbc.update(
                "UPDATE members m "
                        + "JOIN app_users u ON LOWER(m.email) = LOWER(u.email) "
                        + "SET m.password = u.password, "
                        + "    m.role     = u.role "
                        + "WHERE m.password IS NULL");

        if (migrated > 0) {
            log.warn("Migrated credentials for {} member(s) from app_users to members.", migrated);
        }

        int createdProfiles = jdbc.update(
                "INSERT INTO members "
                        + "(student_name, roll_no, branch, phone, email, password, role) "
                        + "SELECT COALESCE(NULLIF(u.name, ''), 'Legacy Member'), "
                        + "       CONCAT('LEGACY-', u.id), 'Legacy', '0000000000', "
                        + "       LOWER(u.email), u.password, u.role "
                        + "FROM app_users u "
                        + "LEFT JOIN members m ON LOWER(m.email) = LOWER(u.email) "
                        + "WHERE m.id IS NULL");

        if (createdProfiles > 0) {
            log.warn("Created {} member profile(s) for legacy login accounts.", createdProfiles);
        }
    }

    private void migrateBorrowRecordMemberForeignKey() {
        List<String> legacyConstraints = jdbc.queryForList(
                "SELECT CONSTRAINT_NAME FROM information_schema.KEY_COLUMN_USAGE "
                        + "WHERE TABLE_SCHEMA = DATABASE() "
                        + "AND TABLE_NAME = 'borrow_records' "
                        + "AND COLUMN_NAME = 'member_id' "
                        + "AND REFERENCED_TABLE_NAME = 'app_users'",
                String.class);

        for (String constraint : legacyConstraints) {
            jdbc.execute(
                    "ALTER TABLE borrow_records DROP FOREIGN KEY `"
                            + constraint.replace("`", "``") + "`");
        }

        if (!legacyConstraints.isEmpty()) {
            int relinked = jdbc.update(
                    "UPDATE borrow_records r "
                            + "JOIN app_users u ON r.member_id = u.id "
                            + "JOIN members m ON LOWER(m.email) = LOWER(u.email) "
                            + "SET r.member_id = m.id");

            log.info("Re-linked {} borrow record(s) to member profiles.", relinked);
        }

        boolean memberConstraintExists = Boolean.TRUE.equals(
                jdbc.queryForObject(
                        "SELECT COUNT(*) > 0 FROM information_schema.KEY_COLUMN_USAGE "
                                + "WHERE TABLE_SCHEMA = DATABASE() "
                                + "AND TABLE_NAME = 'borrow_records' "
                                + "AND COLUMN_NAME = 'member_id' "
                                + "AND REFERENCED_TABLE_NAME = 'members'",
                        Boolean.class));

        if (!memberConstraintExists) {
            jdbc.execute(
                    "ALTER TABLE borrow_records "
                            + "ADD CONSTRAINT fk_borrow_records_member "
                            + "FOREIGN KEY (member_id) REFERENCES members(id)");
        }
    }

    private void initializeBookAvailability() {
        int initialized = jdbc.update(
                "UPDATE book b "
                        + "SET b.available = GREATEST(0, b.quantity - ("
                        + "    SELECT COUNT(*) FROM borrow_records r "
                        + "    WHERE r.book_id = b.id AND UPPER(r.status) = 'BORROWED'"
                        + ")) "
                        + "WHERE b.available IS NULL");

        if (initialized > 0) {
            log.info("Initialized availability for {} existing book(s).", initialized);
        }
    }

    private void ensureAdminExists() {

        if (memberRepository.existsByRole(Role.ADMIN)) {
            return; // at least one admin already exists
        }

        // If a member with the admin email exists but has no role (wasn't in app_users),
        // promote them to ADMIN.
        memberRepository.findByEmailIgnoreCase(adminEmail).ifPresentOrElse(
                existing -> {
                    existing.setPassword(passwordEncoder.encode(adminPassword));
                    existing.setRole(Role.ADMIN);
                    memberRepository.save(existing);
                    log.warn("Promoted existing member {} to ADMIN.", adminEmail);
                },
                () -> {
                    // Create a brand-new admin member
                    Member admin = new Member();
                    admin.setStudentName(adminName);
                    admin.setRollNo("ADMIN-001");
                    admin.setBranch("Administration");
                    admin.setPhone("0000000000");
                    admin.setEmail(adminEmail);
                    admin.setPassword(passwordEncoder.encode(adminPassword));
                    admin.setRole(Role.ADMIN);
                    memberRepository.save(admin);
                    log.warn("Default ADMIN account created -> email: {} "
                            + "(change the password after first login)", adminEmail);
                }
        );
    }
}
