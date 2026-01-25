/**
 * 게시글 상세 페이지 JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
    }

    // 게시글 상세 데이터 로드
    loadPostDetail();

    // 댓글 목록 로드
    loadComments();

    // 댓글 작성 버튼 이벤트
    const commentSubmitBtn = document.getElementById('comment-submit-btn');
    const commentTextarea = document.getElementById('comment-textarea');

    if (commentSubmitBtn) {
        commentSubmitBtn.addEventListener('click', function() {
            const content = commentTextarea.value.trim();
            if (content) {
                // TODO: 실제 API 호출로 댓글 작성
                console.log('댓글 작성:', content);
                commentTextarea.value = '';
                // 임시: 댓글 목록 새로고침
                loadComments();
            } else {
                alert('댓글 내용을 입력해주세요.');
            }
        });
    }

    /**
     * 게시글 상세 데이터 로드
     */
    function loadPostDetail() {
        // TODO: 실제 API 호출로 교체
        // 임시 테스트 데이터
        const testPostDetailData = {
            title: '게시글 상세 페이지 테스트 제목입니다',
            user_nickname: '홍길동',
            create_at: '2026-01-23',
            post_image_url: 'https://via.placeholder.com/800x400',
            content: '이것은 게시글의 상세 내용입니다.\n\n여러 줄에 걸쳐 작성된 내용을 표시할 수 있습니다.\n\n게시글 상세 페이지에서는 전체 내용을 확인할 수 있습니다.',
            like_count: 42,
            view_count: 328,
            comment_count: 15
        };

        const container = document.getElementById('post-detail-container');
        if (container) {
            container.innerHTML = PostDetailItem(testPostDetailData);

            // 수정/삭제 버튼 이벤트 추가
            addPostActionEvents();
        }
    }

    /**
     * 댓글 목록 로드
     */
    function loadComments() {
        // TODO: 실제 API 호출로 교체
        // 임시 테스트 데이터
        const testComments = [
            {
                user_nickname: '김철수',
                create_at: '2026-01-23',
                content: '좋은 게시글 감사합니다!'
            },
            {
                user_nickname: '이영희',
                create_at: '2026-01-23',
                content: '유익한 정보네요. 많은 도움이 되었습니다.'
            },
            {
                user_nickname: '박민수',
                create_at: '2026-01-23',
                content: '댓글 테스트입니다. 여러 줄에 걸쳐 작성된 댓글도 잘 표시되는지 확인해봅니다.'
            },
            {
                user_nickname: '정수진',
                create_at: '2026-01-23',
                content: '저도 같은 생각입니다!'
            },
            {
                user_nickname: '최동욱',
                create_at: '2026-01-23',
                content: '좋은 정보 공유해주셔서 감사합니다.'
            }
        ];

        const container = document.getElementById('comment-list-container');
        if (container) {
            const commentsHTML = testComments.map(comment => CommentItem(comment)).join('');
            container.innerHTML = commentsHTML;
        }
    }

    /**
     * 게시글 수정/삭제 버튼 이벤트 추가
     */
    function addPostActionEvents() {
        const editBtn = document.querySelector('.post-detail-item .btn-edit');
        const deleteBtn = document.querySelector('.post-detail-item .btn-delete');

        if (editBtn) {
            editBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                // TODO: 게시글 수정 페이지로 이동
                console.log('게시글 수정 버튼 클릭');
            });
        }

        if (deleteBtn) {
            deleteBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (confirm('정말 삭제하시겠습니까?')) {
                    // TODO: 게시글 삭제 API 호출
                    console.log('게시글 삭제 버튼 클릭');
                }
            });
        }
    }
});
