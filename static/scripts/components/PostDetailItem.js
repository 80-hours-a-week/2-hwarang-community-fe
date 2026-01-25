/* 게시글 상세 아이템 컴포넌트 */

/**
 * 게시글 상세 아이템 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/post_detail_item_style.css">
 *
 * @param {Object} [data={}]            인자
 * @param {string} data.title           제목
 * @param {string} data.user_nickname   작성자 닉네임
 * @param {string} data.create_at       작성일
 * @param {string} data.post_image_url  게시글 이미지
 * @param {string} data.content         내용
 * @param {number} data.like_count      좋아요 수
 * @param {number} data.view_count      조회수
 * @param {number} data.comment_count   댓글 수
 * @returns {string}                    HTML 문자열
 */

function PostDetailItem(data = {}) {
    // 이미지 섹션 HTML 생성 (이미지 URL이 있을 때만)
    const imageSection = data.post_image_url ? `
        <div class="post-image">
            <img src="${data.post_image_url}" alt="게시글 이미지" id="post-detail-image-${Date.now()}">
        </div>
    ` : '';

    const html = `
        <div class="post-detail-item">
            <!-- 1. 제목 -->
            <h2 class="title">${data.title}</h2>
            <div class="spacer-16"></div>
            
            <!-- 2. (작성자+작성일) + (수정버튼+삭제버튼) 양 끝 -->
            <div class="header-row">
                <div class="user-info">
                    <div class="profile-image"></div>
                    <div class="user-text">
                        <span class="user-nickname">${data.user_nickname}</span>
                        <span class="date">${data.create_at}</span>
                    </div>
                </div>
                <div class="action-buttons">
                    <button class="btn-edit">수정</button>
                    <button class="btn-delete">삭제</button>
                </div>
            </div>
            
            <!-- 3. 구분선 -->
            <div class="spacer-24"></div>
            <hr class="divider">
            
            ${imageSection ? '<div class="spacer-16"></div>' : ''}
            <!-- 4. 게시글 이미지 -->
            ${imageSection}
            
            <!-- 5. 내용 -->
            <div class="content">
                ${data.content}
            </div>
            <div class="spacer-32"></div>
            
            <!-- 6. 좋아요수/조회수/댓글수 사각형 중앙 -->
            <div class="stats-container">
                <div class="stats">
                    <div class="stat-item likes">
                        <span class="stat-value">${data.like_count}</span>
                        <span class="stat-label">좋아요</span>
                    </div>
                    <div class="stat-item views">
                        <span class="stat-value">${data.view_count}</span>
                        <span class="stat-label">조회수</span>
                    </div>
                    <div class="stat-item comments">
                        <span class="stat-value">${data.comment_count}</span>
                        <span class="stat-label">댓글</span>
                    </div>
                </div>
            </div>
            
            <!-- 7. 구분선 -->
            <div class="spacer-32"></div>
            <hr class="divider">
        </div>
    `;

    // 이미지 로드 에러 처리를 위한 이벤트 리스너 등록
    if (data.post_image_url) {
        setTimeout(() => {
            const img = document.querySelector('.post-image img');
            if (img) {
                img.addEventListener('error', function() {
                    const parent = this.parentElement;
                    if (parent) {
                        parent.style.display = 'none';
                    }
                });
            }
        }, 0);
    }

    return html;
}