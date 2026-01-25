/* 게시글 작성 페이지 */

document.addEventListener('DOMContentLoaded', function() {
    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
    }

    // FileInputButton 컴포넌트 렌더링
    const fileInputContainer = document.getElementById('file-input-container');
    if (fileInputContainer) {
        fileInputContainer.innerHTML = FileInputButton({
            id: 'image',
            name: 'image',
            accept: 'image/*',
            placeholder: '선택된 파일 없음'
        });
    }

    // ActionButton 컴포넌트 렌더링
    const submitButtonContainer = document.getElementById('submit-button-container');
    if (submitButtonContainer) {
        submitButtonContainer.innerHTML = ActionButton({
            text: '완료',
            type: 'submit'
        });
    }

    const postForm = document.getElementById('post-form');
    const fileInput = document.getElementById('image');
    const fileSelectBtn = document.querySelector('.btn-file-select');
    const fileNameSpan = document.querySelector('.file-name');

    // 파일 선택 버튼 클릭 이벤트
    if (fileSelectBtn) {
        fileSelectBtn.addEventListener('click', function() {
            fileInput.click();
        });
    }

    // 파일 선택 시 파일명 표시
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            if (fileInput.files.length > 0) {
                fileNameSpan.textContent = fileInput.files[0].name;
            } else {
                fileNameSpan.textContent = '선택된 파일 없음';
            }
        });
    }

    // 폼 제출 이벤트
    if (postForm) {
        postForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(postForm);
            const title = formData.get('title');
            const content = formData.get('content');
            const image = formData.get('image');

            // TODO: 실제 API 호출로 교체
            console.log('게시글 작성:', {
                title: title,
                content: content,
                image: image ? image.name : null
            });

            // 임시: 게시글 목록으로 이동
            // window.location.href = '/posts';
            alert('게시글이 작성되었습니다.');
        });
    }
});
