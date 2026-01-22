/**
 * 게시글 아이템 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/post_item_style.css">
 *
 * @param {Object} data                 인자
 * @param {string} data.title           제목
 * @param {number} data.like_count      좋아요 수
 * @param {number} data.comment_count   댓글 수
 * @param {number} data.view_count      조회수
 * @param {string} data.create_at       작성일
 * @param {string} data.user_nickname   작성자 닉네임
 * @param {Object} [options]            옵션
 * @param {number} [options.width]      가로 크기 (픽셀)
 * @param {number} [options.height]     세로 크기 (픽셀)
 * @returns {string}                    HTML 문자열
 */

function PostItem(data, options = {}) {
    const widthStyle = options?.width ? `width: ${options.width}px;` : '';
    const heightStyle = options?.height ? `height: ${options.height}px;` : '';

    return `
        <div class="post-item" style="${widthStyle} ${heightStyle}">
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