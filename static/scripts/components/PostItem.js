/* 게시글 아이템 컴포넌트 */

/**
 * 게시글 아이템 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/post_item_style.css">
 *
 * @param {Object} [data={}]            인자
 * @param {string} data.title           제목
 * @param {number} data.like_count      좋아요 수
 * @param {number} data.comment_count   댓글 수
 * @param {number} data.view_count      조회수
 * @param {string} data.create_at       작성일
 * @param {string} data.user_nickname   작성자 닉네임
 * @returns {string}                    HTML 문자열
 */

function PostItem(data = {}) {
    return `
        <div class="post-item">
        
            <!-- 상단: 제목, 메타 정보 -->
            <div class="post-item-top">
                <div class="title">${data.title}</div>
                <div class="spacer-10"></div>
                <div class="meta-row">
                    <div class="meta-left">
                        <span class="likes">좋아요 ${data.like_count}</span>
                        <span class="comments">댓글 ${data.comment_count}</span>
                        <span class="views">조회수 ${data.view_count}</span>
                    </div>
                    <div class="meta-right">
                        <span class="date">${data.create_at}</span>
                    </div>
                </div>
            </div>
            
            <!-- 구분선 -->
            <hr class="divider">
            
            <!-- 하단: 작성자 정보 -->
            <div class="post-item-bottom">
                <div class="profile-image"></div>
                <span class="user-nickname">${data.user_nickname}</span>
            </div>
            
        </div>
    `;
}