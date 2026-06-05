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

    function setError(errorElement, inputElement, message) {
        errorElement.textContent = message;
        if (inputElement) {
            inputElement.style.borderColor = message ? '#c0392b' : '#ccc';
        }
    }

    function clearError(errorElement, inputElement) {
        errorElement.textContent = '';
        if (inputElement) {
            inputElement.style.borderColor = '#ccc';
        }
    }

    function validateUsername() {
        const username = usernameInput.value.trim();
        if (!username) {
            setError(usernameError, usernameInput, 'Username is required.');
            return false;
        }
        clearError(usernameError, usernameInput);
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            setError(emailError, emailInput, 'Email is required.');
            return false;
        }
        if (!emailPattern.test(email)) {
            setError(emailError, emailInput, 'Please enter a valid email address.');
            return false;
        }
        clearError(emailError, emailInput);
        return true;
    }

    function validatePassword() {
        const password = passwordInput.value;
        if (!password) {
            setError(passwordError, passwordInput, 'Password is required.');
            return false;
        }
        if (password.length < 8) {
            setError(passwordError, passwordInput, 'Password must be at least 8 characters long.');
            return false;
        }
        clearError(passwordError, passwordInput);
        return true;
    }

    function validateTerms() {
        if (!termsInput.checked) {
            setError(termsError, null, 'You must agree to the terms and conditions.');
            return false;
        }
        clearError(termsError, null);
        return true;
    }

    function showMessage(text, isError = false) {
        messageDiv.textContent = text;
        messageDiv.style.color = isError ? '#c0392b' : '#0a7';
    }

    usernameInput.addEventListener('input', () => {
        clearError(usernameError, usernameInput);
        showMessage('');
    });

    emailInput.addEventListener('input', () => {
        clearError(emailError, emailInput);
        showMessage('');
    });

    passwordInput.addEventListener('input', () => {
        clearError(passwordError, passwordInput);
        showMessage('');
    });

    termsInput.addEventListener('change', () => {
        clearError(termsError, null);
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
        startResendCountdown();
    });

    function startResendCountdown() {
        let countdown = 10;
        resendBtn.disabled = true;
        resendBtn.textContent = `Resend Verification (${countdown}s)`;

        const timer = setInterval(() => {
            countdown -= 1;
            if (countdown >= 0) {
                resendBtn.textContent = `Resend Verification (${countdown}s)`;
            }
            if (countdown <= 0) {
                clearInterval(timer);
                resendBtn.disabled = false;
                resendBtn.textContent = 'Resend Verification';
            }
        }, 1000);
    }

    resendBtn.addEventListener('click', () => {
        if (resendBtn.disabled) {
            return;
        }
        showMessage('Verification email is being resent...');
        resendBtn.disabled = true;
        startResendCountdown();
    });
});
