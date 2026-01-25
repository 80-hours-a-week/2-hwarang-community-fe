/* 회원정보 수정 페이지 */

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

    const userEditForm = document.getElementById('user-edit-form');
    const userEmailElement = document.getElementById('user-email');
    const nicknameInput = document.getElementById('nickname');
    const deleteAccountBtn = document.getElementById('delete-account-btn');

    // 기존 사용자 데이터 로드
    loadUserData();

    // 폼 제출 이벤트
    if (userEditForm) {
        userEditForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(userEditForm);
            const nickname = formData.get('nickname');

            // TODO: 실제 API 호출로 교체
            console.log('회원정보 수정:', {
                nickname: nickname
            });

            alert('회원정보가 수정되었습니다.');
        });
    }

    // 회원 탈퇴 버튼 클릭 이벤트
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', function() {
            const confirmed = confirm('정말로 회원탈퇴 하시겠습니까?');

            if (confirmed) {
                // TODO: 실제 API 호출로 교체
                console.log('회원 탈퇴 요청');
                alert('회원탈퇴가 완료되었습니다.');
                // window.location.href = '/';
            }
        });
    }

    /**
     * 기존 사용자 데이터 로드
     */
    function loadUserData() {
        // TODO: 실제 API 호출로 교체
        // 임시 테스트 데이터
        const testUserData = {
            email: 'user@example.com',
            nickname: '사용자닉네임'
        };

        // 폼에 데이터 채우기
        if (userEmailElement) {
            userEmailElement.textContent = testUserData.email;
        }
        if (nicknameInput) {
            nicknameInput.value = testUserData.nickname;
        }
    }
});
