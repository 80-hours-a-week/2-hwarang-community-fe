/* 비밀번호 수정 페이지 */

document.addEventListener('DOMContentLoaded', function() {
    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
    }

    // ActionButton 컴포넌트 렌더링
    const submitButtonContainer = document.getElementById('submit-button-container');
    if (submitButtonContainer) {
        submitButtonContainer.innerHTML = ActionButton({
            text: '수정하기',
            type: 'submit'
        });
    }

    const passwordEditForm = document.getElementById('password-edit-form');
    const passwordInput = document.getElementById('password');
    const passwordConfirmInput = document.getElementById('password-confirm');

    // 폼 제출 이벤트
    if (passwordEditForm) {
        passwordEditForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(passwordEditForm);
            const password = formData.get('password');
            const passwordConfirm = formData.get('password-confirm');

            // 비밀번호 일치 확인
            if (password !== passwordConfirm) {
                alert('비밀번호가 일치하지 않습니다.');
                return;
            }

            // TODO: 실제 API 호출로 교체
            console.log('비밀번호 수정:', {
                password: password
            });

            alert('비밀번호가 수정되었습니다.');
            // window.location.href = '/user/edit';
        });
    }
});
