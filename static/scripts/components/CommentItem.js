/**
 * 댓글 아이템 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/comment_item_style.css">
 *
 * @param {Object} data                 인자
 * @param {string} data.user_nickname   작성자 닉네임
 * @param {string} data.create_at       작성일
 * @param {string} data.content         내용
 * @param {Object} [options]            옵션
 * @param {number} [options.width]      가로 크기 (픽셀)
 * @param {number} [options.height]     세로 크기 (픽셀)
 * @returns {string}                    HTML 문자열
 */

function CommentItem(data, options = {}) {
    const widthStyle = options?.width ? `width: ${options.width}px;` : '';
    const heightStyle = options?.height ? `height: ${options.height}px;` : '';

    return `
        <div class="comment-item" style="${widthStyle} ${heightStyle}">
            <div class="meta">
                <span class="author">By: ${data.user_nickname}</span>
                <span class="date">Posted on: ${data.create_at}</span>
            </div>
            <div class="content">${data.content}</div>
        </div>
    `;
}