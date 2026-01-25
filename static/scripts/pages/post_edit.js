/* 게시글 수정 페이지 */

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
            text: '수정하기',
            type: 'submit'
        });
    }

    const postEditForm = document.getElementById('post-edit-form');
    const fileInput = document.getElementById('image');
    const fileSelectBtn = document.querySelector('.btn-file-select');
    const fileNameSpan = document.querySelector('.file-name');

    // 기존 게시글 데이터 로드
    loadPostData();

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
    if (postEditForm) {
        postEditForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(postEditForm);
            const title = formData.get('title');
            const content = formData.get('content');
            const image = formData.get('image');

            // TODO: 실제 API 호출로 교체
            console.log('게시글 수정:', {
                title: title,
                content: content,
                image: image ? image.name : null
            });

            // 임시: 게시글 상세로 이동
            // window.location.href = '/posts/' + postId;
            alert('게시글이 수정되었습니다.');
        });
    }

    /**
     * 기존 게시글 데이터 로드
     */
    function loadPostData() {
        // TODO: 실제 API 호출로 교체
        // 임시 테스트 데이터
        const testPostData = {
            title: '기존 게시글 제목',
            content: '기존 게시글 내용입니다.\n\n여러 줄로 작성된 내용도 표시됩니다.',
            image_url: 'https://via.placeholder.com/800x400'
        };

        // 폼에 데이터 채우기
        document.getElementById('title').value = testPostData.title;
        document.getElementById('content').value = testPostData.content;

        if (testPostData.image_url) {
            fileNameSpan.textContent = '기존 이미지 유지';
        }
    }
});
