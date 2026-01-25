/* API 설정 */

// 백엔드 API 서버 주소
const API_BASE_URL = 'http://localhost:8080';

// API 엔드포인트
const API_ENDPOINTS = {
    // 인증
    login: `${API_BASE_URL}/api/auth/login`,
    signup: `${API_BASE_URL}/api/auth/signup`,
    logout: `${API_BASE_URL}/api/auth/logout`,

    // 사용자
    userInfo: `${API_BASE_URL}/api/user`,
    updateUser: `${API_BASE_URL}/api/user/update`,
    updatePassword: `${API_BASE_URL}/api/user/password`,
    deleteUser: `${API_BASE_URL}/api/user/delete`,

    // 게시글
    posts: `${API_BASE_URL}/api/posts`,
    createPost: `${API_BASE_URL}/api/posts`,
    postDetail: (id) => `${API_BASE_URL}/api/posts/${id}`,
    updatePost: (id) => `${API_BASE_URL}/api/posts/${id}`,
    deletePost: (id) => `${API_BASE_URL}/api/posts/${id}`,

    // 댓글
    comments: (postId) => `${API_BASE_URL}/api/posts/${postId}/comments`,
    createComment: (postId) => `${API_BASE_URL}/api/posts/${postId}/comments`,
    updateComment: (postId, commentId) => `${API_BASE_URL}/api/posts/${postId}/comments/${commentId}`,
    deleteComment: (postId, commentId) => `${API_BASE_URL}/api/posts/${postId}/comments/${commentId}`,

    // 헬스체크
    health: `${API_BASE_URL}/api/health`,
};
