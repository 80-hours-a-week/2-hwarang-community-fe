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
 * @param {Object} [options]            옵션
 * @param {number} [options.width]      가로 크기 (픽셀)
 * @param {number} [options.height]     세로 크기 (픽셀)
 * @returns {string}                    HTML 문자열
 */

function PostDetailItem(data, options = {}) {
    const widthStyle = options?.width ? `width: ${options.width}px;` : '';
    const heightStyle = options?.height ? `height: ${options.height}px;` : '';

    return `
        <div class="post-detail-item" style="${widthStyle} ${heightStyle}">
            <h2 class="title">${data.title}</h2>
            <div class="meta">
                <span class="author">By: ${data.user_nickname}</span>
                <span class="date">Posted on: ${data.create_at}</span>
            </div>
            <div class="image">
                <img src="${data.post_image_url}" alt="Post Image">
            </div>
            <div class="content">${data.content}</div>
            <div class="stats">
                <span class="likes">Likes: ${data.like_count}</span>
                <span class="comments">Comments: ${data.comment_count}</span>
                <span class="views">Views: ${data.view_count}</span>
            </div>
        </div>
    `;
}