const registeredUserDetails = document.querySelector(".registeredUserDetails");
registeredUserDetails.style.display = "none";

function registerUser() {
    // Prompt for Full Name
    let fullName;
    while (true) {
        fullName = prompt("Enter your full name (at least 2 words):");
        if (fullName === null) return;
        if (fullName.trim().split(" ").length >= 2) break;
        alert("Full name must contain at least 2 words.");
    }

    // Prompt for Email
    let email;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    while (true) {
        email = prompt("Enter your email:");
        if (email === null) return;
        if (emailRegex.test(email)) break;
        alert("Invalid email format.");
    }

    // Prompt for Password
    let password;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    while (true) {
        password = prompt(
            "Enter your password (8+ chars, uppercase, number, special char):"
        );
        if (password === null) return;
        if (passwordRegex.test(password)) break;
        alert("Password does not meet requirements.");
    }

    // Confirm Password
    while (true) {
        let confirmPassword = prompt("Confirm your password:");
        if (confirmPassword === null) return;
        if (confirmPassword === password) break;
        alert("Passwords do not match.");
    }

    // Prompt for Age
    let age;
    while (true) {
        age = prompt("Enter your age (18 or older):");
        if (age === null) return;
        if (!isNaN(age) && Number(age) >= 18) break;
        alert("Age must be a number 18 or older.");
    }

    // Show registration success
    alert("Registration successful!");
    registeredUserDetails.style.display = "block";
    registeredUserDetails.innerHTML = `
        <h3>Registered User Details</h3>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Age:</strong> ${age}</p>
    `;
}
