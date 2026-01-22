/**
 * 게시글 아이템 HTML 생성 함수
 * @param {Object} data                 인자
 * @param {string} data.title           제목
 * @param {number} data.like_count      좋아요 수
 * @param {number} data.comment_count   댓글 수
 * @param {number} data.view_count      조회수
 * @param {string} data.create_at       작성일
 * @param {string} data.user_nickname   작성자 닉네임
 * @returns {string}                    HTML 문자열
 **/

function PostItem(data) {
    return `
        <div class="post-item">
            <div class="title">${data.title}</div>
            <div class="meta">
                <span class="likes">Likes: ${data.like_count}</span>
                <span class="comments">Comments: ${data.comment_count}</span>
                <span class="views">Views: ${data.view_count}</span>
                <span class="date">Posted on: ${data.create_at}</span>
                <span class="author">By: ${data.user_nickname}</span>
            </div>
        </div>
    `;
}