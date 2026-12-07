function MemberForm({
    updateMember,
    updateStudentName,
    setUpdateStudentName,
    updateRollNo,
    setUpdateRollNo,
    updateBranch,
    setUpdateBranch,
    updatePhone,
    setUpdatePhone,
    updateEmail,
    setUpdateEmail
}) {
    return (
        <div className="w-full max-w-xl mx-auto my-8 px-6 py-7 flex flex-col gap-4 border border-[#9DAFA2] rounded-2xl bg-[#F1F4F0] shadow-[0_16px_38px_rgba(24,56,43,0.14)]">
            <h2 className="text-2xl font-bold text-[#18382B] mb-1">Update Member</h2>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-name">Full Name</label>
                <input
                    id="member-name"
                    type="text"
                    placeholder="Enter student name"
                    value={updateStudentName}
                    onChange={(event) => setUpdateStudentName(event.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-roll">Roll Number</label>
                <input
                    id="member-roll"
                    type="text"
                    placeholder="Enter student roll no"
                    value={updateRollNo}
                    onChange={(event) => setUpdateRollNo(event.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-branch">Branch</label>
                <input
                    id="member-branch"
                    type="text"
                    placeholder="Enter student branch"
                    value={updateBranch}
                    onChange={(event) => setUpdateBranch(event.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-phone">Phone Number</label>
                <input
                    id="member-phone"
                    type="text"
                    placeholder="Enter student phone"
                    value={updatePhone}
                    onChange={(event) => setUpdatePhone(event.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-email">Email Address</label>
                <input
                    id="member-email"
                    type="text"
                    placeholder="Enter student email"
                    value={updateEmail}
                    onChange={(event) => setUpdateEmail(event.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                />
            </div>
            <button
                onClick={updateMember}
                className="min-h-11 self-end px-5 py-2.5 rounded-lg bg-[#BC5B16] hover:bg-[#98470F] text-white font-semibold shadow-md transition hover:-translate-y-0.5"
            >
                Update Member
            </button>
        </div>
    );
}

export default MemberForm;
