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

    // 길이 검사
    if (password.length < minLength || password.length > maxLength) {
        return false;
    }

    // 대문자 포함 검사
    const hasUpperCase = /[A-Z]/.test(password);
    // 소문자 포함 검사
    const hasLowerCase = /[a-z]/.test(password);
    // 숫자 포함 검사
    const hasNumber = /[0-9]/.test(password);
    // 특수문자 포함 검사
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

    return hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
}

// 닉네임 유효성 검사
function validateNickname(nickname) {
    const minLength = 2;
    const maxLength = 10;
    const nicknameRegex = /^[가-힣a-zA-Z0-9]+$/;
    if (nickname.length < minLength || nickname.length > maxLength) {
        return false;
    }
    return nicknameRegex.test(nickname);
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

// 폼 유효성 검사 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordConfirmInput = document.getElementById('password-confirm');
    const nicknameInput = document.getElementById('nickname');
    const loginForm = document.querySelector('.login-form');

    // 요소가 없으면 해당 검사 스킵
    if (!emailInput || !passwordInput || !loginForm) {
        return;
    }

    // 이메일 실시간 검사
    emailInput.addEventListener('blur', function() {
        const email = emailInput.value.trim();
        if (email === '') {
            removeError(emailInput);
            return;
        }
        if (!validateEmail(email)) {
            showError(emailInput, '이메일 형식이 올바르지 않습니다.');
        } else {
            removeError(emailInput);
        }
    });

    // 비밀번호 실시간 검사
    passwordInput.addEventListener('blur', function() {
        const password = passwordInput.value;
        if (password === '') {
            removeError(passwordInput);
            return;
        }
        if (!validatePassword(password)) {
            showError(passwordInput, '비밀번호는 8~20자, 대문자/소문자/숫자/특수문자 각 1개 이상 포함');
        } else {
            removeError(passwordInput);
        }
    });

    // 비밀번호 확인 검사 (회원가입 폼에만 존재)
    if (passwordConfirmInput) {
        passwordConfirmInput.addEventListener('blur', function() {
            const password = passwordInput.value;
            const passwordConfirm = passwordConfirmInput.value;
            if (passwordConfirm === '') {
                removeError(passwordConfirmInput);
                return;
            }
            if (password !== passwordConfirm) {
                showError(passwordConfirmInput, '비밀번호가 일치하지 않습니다.');
            } else {
                removeError(passwordConfirmInput);
            }
        });

        passwordConfirmInput.addEventListener('input', function() {
            removeError(passwordConfirmInput);
        });
    }

    // 닉네임 실시간 검사 (회원가입 폼에만 존재)
    if (nicknameInput) {
        nicknameInput.addEventListener('blur', function() {
            const nickname = nicknameInput.value.trim();
            if (nickname === '') {
                removeError(nicknameInput);
                return;
            }
            if (!validateNickname(nickname)) {
                showError(nicknameInput, '닉네임은 2~10자의 한글, 영문, 숫자만 가능합니다.');
            } else {
                removeError(nicknameInput);
            }
        });

        nicknameInput.addEventListener('input', function() {
            removeError(nicknameInput);
        });
    }

    // 입력 시작 시 에러 메시지 제거
    emailInput.addEventListener('input', function() {
        removeError(emailInput);
    });

    passwordInput.addEventListener('input', function() {
        removeError(passwordInput);
    });
});