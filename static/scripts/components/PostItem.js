// 게시글 아이템 컴포넌트
function PostItem(data) {
    return `
        <div class="post-item">
            <div class="title">${data.title}</div>
            <div class="content">${data.content}</div>
            <div class="author">${data.author}</div>
        </div>
    `;
}