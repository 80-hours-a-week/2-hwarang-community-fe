// 게시글 상세 아이템 컴포넌트
function PostDetailItem(data) {
    return `
        <div class="post-detail-item">
            <div class="header">
                <h2>${data.title}</h2>
                <span class="author">${data.author}</span>
            </div>
            <div class="body">${data.content}</div>
        </div>
    `;
}