/* 댓글 아이템 컴포넌트 */

/**
 * 댓글 아이템 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/comment_item_style.css">
 *
 * @param {Object} [data={}]            인자
 * @param {string} data.user_nickname   작성자 닉네임
 * @param {string} data.create_at       작성일
 * @param {string} data.content         내용
 * @returns {string}                    HTML 문자열
 */

function CommentItem(data = {}) {
    return `
        <div class="comment-item">
        
            <!-- 첫 줄: 작성자 닉네임 + 작성일 -->
            <div class="comment-header">
                <div class="profile-image"></div>
                <div class="user-text">
                    <span class="user-nickname">${data.user_nickname}</span>
                    <span class="date">${data.create_at}</span>
                </div>
            </div>
            <div class="spacer-8"></div>
            
            <!-- 하단: 내용 -->
            <div class="comment-content">
                ${data.content}
            </div>
            
        </div>
    `;
}