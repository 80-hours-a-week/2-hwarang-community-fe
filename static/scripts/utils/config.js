/* API 설정 */

// 백엔드 API 서버 주소
const API_BASE_URL = 'http://localhost:8000';

// API 엔드포인트
const API_ENDPOINTS = {
    // 헬스체크
    health: `${API_BASE_URL}/api/health`,

    // 회원 관리
    signup: `${API_BASE_URL}/api/v1/users/signup`,
    login: `${API_BASE_URL}/api/v1/users/login`,
    logout: `${API_BASE_URL}/api/v1/users/logout`,
    availableEmail: `${API_BASE_URL}/api/v1/users/available/email`,
    availableNickname: `${API_BASE_URL}/api/v1/users/available/user-nickname`,
    userMe: (userId) => `${API_BASE_URL}/api/v1/users/me/${userId}`,
    changePassword: (userId) => `${API_BASE_URL}/api/v1/users/me/password/${userId}`,
    changeNickname: (userId) => `${API_BASE_URL}/api/v1/users/me/nickname/${userId}`,
    changeProfileImage: (userId) => `${API_BASE_URL}/api/v1/users/me/profile-image-url/${userId}`,
    deleteUser: (userId) => `${API_BASE_URL}/api/v1/users/me/${userId}`,

    // 게시글
    createPost: `${API_BASE_URL}/api/v1/posts`,
    getPosts: (offset = 0, limit = 10) => `${API_BASE_URL}/api/v1/posts?offset=${offset}&limit=${limit}`,
    getPost: (postId) => `${API_BASE_URL}/api/v1/posts/${postId}`,
    updatePost: (postId) => `${API_BASE_URL}/api/v1/posts/${postId}`,
    deletePost: (postId) => `${API_BASE_URL}/api/v1/posts/${postId}`,
    likePost: (postId) => `${API_BASE_URL}/api/v1/posts/${postId}/like`,
    unlikePost: (postId) => `${API_BASE_URL}/api/v1/posts/${postId}/unlike`,

    // 댓글
    createComment: (postId) => `${API_BASE_URL}/api/v1/posts/${postId}/comments`,
    getComments: (postId, offset = 0, limit = 10) => `${API_BASE_URL}/api/v1/posts/${postId}/comments?offset=${offset}&limit=${limit}`,
    updateComment: (postId, commentId) => `${API_BASE_URL}/api/v1/posts/${postId}/comments/${commentId}`,
    deleteComment: (postId, commentId) => `${API_BASE_URL}/api/v1/posts/${postId}/comments/${commentId}`,
};
