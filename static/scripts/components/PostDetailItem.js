/**
 * 게시글 상세 아이템 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/post_detail_item_style.css">
 *
 * @param {Object} data                 인자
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

function PostDetailItem(data) {
    return `
        <div class="post-detail-item">
            <!-- 1. 제목 -->
            <h2 class="title">${data.title}</h2>
            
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
            <hr class="divider">
            
            <!-- 4. 게시글 이미지 -->
            <div class="post-image">
                <img src="${data.post_image_url}" alt="게시글 이미지">
            </div>
            
            <!-- 5. 내용 -->
            <div class="content">
                ${data.content}
            </div>
            
            <!-- 6. 좋아요수/조회수/댓글수 사각형 중앙 -->
            <div class="stats-container">
                <div class="stats">
                    <span class="likes">좋아요 ${data.like_count}</span>
                    <span class="views">조회수 ${data.view_count}</span>
                    <span class="comments">댓글 ${data.comment_count}</span>
                </div>
            </div>
            
            <!-- 7. 구분선 -->
            <hr class="divider">
        </div>
    `;
}