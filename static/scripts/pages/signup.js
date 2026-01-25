// 회원가입 페이지 로직
// 회원가입 페이지 로직
document.addEventListener('DOMContentLoaded', () => {
    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // 회원가입 처리 로직
        });
    }
});