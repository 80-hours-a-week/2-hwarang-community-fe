/* 폼 유효성 검사 유틸리티 */

// 이메일 유효성 검사
function validateEmail(email) {
    const minLength = 5;
    const maxLength = 256;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length < minLength || email.length > maxLength) {
        return false;
    }
    return emailRegex.test(email);
}

// 비밀번호 유효성 검사
function validatePassword(password) {
    const minLength = 8;
    const maxLength = 20;
    return !(password.length < minLength || password.length > maxLength);
}

// 에러 메시지 표시
function showError(inputElement, message) {
    // 기존 에러 메시지 제거
    removeError(inputElement);

    // 에러 메시지 요소 생성
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;

    // 입력 필드 다음에 에러 메시지 삽입
    inputElement.parentElement.appendChild(errorElement);
}

// 에러 메시지 제거
function removeError(inputElement) {
    const formGroup = inputElement.parentElement;
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// 이메일 입력 필드 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginForm = document.querySelector('.login-form');

    // 이메일 입력 시 실시간 검사
    emailInput.addEventListener('blur', function() {
        const email = emailInput.value.trim();

        if (email === '') {
            removeError(emailInput);
            return;
        }

        if (!validateEmail(email)) {
            showError(emailInput, '경고!');
        } else {
            removeError(emailInput);
        }
    });

    // 비밀번호 입력 시 실시간 검사
    passwordInput.addEventListener('blur', function() {
        const password = passwordInput.value;

        if (password === '') {
            removeError(passwordInput);
            return;
        }

        if (!validatePassword(password)) {
            showError(passwordInput, '경고!');
        } else {
            removeError(passwordInput);
        }
    });

    // 입력 시작 시 에러 메시지 제거
    emailInput.addEventListener('input', function() {
        removeError(emailInput);
    });

    passwordInput.addEventListener('input', function() {
        removeError(passwordInput);
    });

    // 폼 제출 시 최종 검사
    loginForm.addEventListener('submit', function(e) {
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        let hasError = false;

        // 이메일 검사
        if (!validateEmail(email)) {
            showError(emailInput, '경고!');
            hasError = true;
        }

        // 비밀번호 검사
        if (!validatePassword(password)) {
            showError(passwordInput, '경고!');
            hasError = true;
        }

        // 에러가 있으면 제출 방지
        if (hasError) {
            e.preventDefault();
        }
    });
});