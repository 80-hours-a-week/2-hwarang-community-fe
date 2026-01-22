/**
 * 댓글 아이템 HTML 생성 함수
 * @param {Object} data                 인자
 * @param {string} data.user_nickname   작성자 닉네임
 * @param {string} data.create_at       작성일
 * @param {string} data.content         내용
 * @returns {string}                    HTML 문자열
 **/

function CommentItem(data) {
    return `
        <div class="comment-item">
            <div class="meta">
                <span class="author">By: ${data.user_nickname}</span>
                <span class="date">Posted on: ${data.create_at}</span>
            </div>
            <div class="content">${data.content}</div>
        </div>
    `;
}