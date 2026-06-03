document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signup');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const termsInput = document.getElementById('terms');
    const resendBtn = document.getElementById('resendBtn');
    const messageDiv = document.getElementById('message');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const termsError = document.getElementById('termsError');

    function setError(errorElement, message) {
        errorElement.textContent = message;
    }

    function clearError(errorElement) {
        errorElement.textContent = '';
    }

    function validateUsername() {
        const username = usernameInput.value.trim();
        const isValid = username.length >= 3;
        setError(usernameError, isValid ? '' : 'Username must be at least 3 characters long.');
        return isValid;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailPattern.test(email);
        setError(emailError, isValid ? '' : 'Please enter a valid email address.');
        return isValid;
    }

    function validatePassword() {
        const password = passwordInput.value;
        const hasLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);

        let message = '';
        if (!hasLength) {
            message = 'Password must be at least 8 characters long.';
        } else if (!hasUppercase) {
            message = 'Password must include at least one uppercase letter.';
        } else if (!hasLowercase) {
            message = 'Password must include at least one lowercase letter.';
        } else if (!hasNumber) {
            message = 'Password must include at least one number.';
        } else if (!hasSpecial) {
            message = 'Password must include at least one special character.';
        }

        setError(passwordError, message);
        return message === '';
    }

    function validateTerms() {
        const isValid = termsInput.checked;
        setError(termsError, isValid ? '' : 'You must agree to the terms and conditions.');
        return isValid;
    }

    function showMessage(text, isError = false) {
        messageDiv.textContent = text;
        messageDiv.style.color = isError ? '#c0392b' : '#0a7';
    }

    usernameInput.addEventListener('input', () => {
        clearError(usernameError);
        showMessage('');
    });

    emailInput.addEventListener('input', () => {
        clearError(emailError);
        showMessage('');
    });

    passwordInput.addEventListener('input', () => {
        clearError(passwordError);
        showMessage('');
    });

    termsInput.addEventListener('change', () => {
        clearError(termsError);
        showMessage('');
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const isFormValid = validateUsername() && validateEmail() && validatePassword() && validateTerms();
        if (!isFormValid) {
            showMessage('Please fix the errors below before submitting the form.', true);
            return;
        }

        showMessage('Signup successful! Verification email has been sent.');
        resendBtn.disabled = false;
        resendBtn.textContent = 'Resend Verification';
    });

    resendBtn.addEventListener('click', () => {
        if (resendBtn.disabled) {
            return;
        }

        resendBtn.disabled = true;
        resendBtn.textContent = 'Sending...';
        showMessage('Resending verification email...');

        setTimeout(() => {
            showMessage('Verification email resent successfully.');
            resendBtn.disabled = false;
            resendBtn.textContent = 'Resend Verification';
        }, 2000);
    });
});

const studentDatabase = [
    {
        id: 1,
        name: 'Khothatso Ramotholo',
        email: 'khothatsoramotholo@gmail.com',
        skill: 'JavaScript'
    },
    {  
        id: 2,
        name: 'John Doe',
        email: 'john.doe@gmail.com',
        skill: 'Python'
    },
    {
        id: 3,
        name: 'Jane Smith',
        email: 'jane@gmail.com',
        skill: 'Java'
    }
]