package com.LibraryManagementSystem.demo.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey signingKey;
    private final long expiration;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.expiration-ms}") long expiration
    ) {
        try {
            this.signingKey = Keys.hmacShaKeyFor(
                    Decoders.BASE64.decode(secret)
            );
        } catch (RuntimeException ex) {
            throw new IllegalStateException(
                    "JWT_SECRET must be a Base64 string that decodes to at least 32 bytes",
                    ex
            );
        }

        this.expiration = expiration;
    }

    // Generate JWT token
    public String generateToken(UserDetails userDetails) {

        Date now = new Date();

        return Jwts.builder()
                .subject(userDetails.getUsername())
                .issuedAt(now)
                .expiration(new Date(now.getTime() + expiration))
                .signWith(signingKey)
                .compact();
    }

    // Extract email from token
    public String extractUsername(String token) {
        return extractAllClaims(token).getSubject();
    }

    // Validate token (signature, owner and expiry)
    public boolean isTokenValid(String token, UserDetails userDetails) {

        Claims claims = extractAllClaims(token);

        return userDetails.getUsername().equals(claims.getSubject())
                && claims.getExpiration().after(new Date());
    }

    // Throws JwtException if the token is tampered, malformed or expired
    private Claims extractAllClaims(String token) {

        return Jwts.parser()
                .verifyWith(signingKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}