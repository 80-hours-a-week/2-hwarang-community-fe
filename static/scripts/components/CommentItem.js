// 댓글 아이템 컴포넌트
function CommentItem(data) {
    return `
        <div class="comment-item">
            <div class="author">${data.author}</div>
            <div class="text">${data.text}</div>
        </div>
    `;
}