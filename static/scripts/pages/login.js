// 로그인 페이지 로직
// 로그인 페이지 로직
document.addEventListener('DOMContentLoaded', () => {
    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // 로그인 처리 로직
        });
    }
});