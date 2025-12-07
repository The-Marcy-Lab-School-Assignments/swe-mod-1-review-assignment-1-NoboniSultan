const maskEmail = (email) => {
    const trimmed = email.trim();
    const [username, domain] = trimmed.split(`@`);
    if (username.length <= 2) {
        return trimmed;
    }
    const maskedUsername = username[0] + `***`;
    return `${maskedUsername}@${domain}`;
}

console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)
