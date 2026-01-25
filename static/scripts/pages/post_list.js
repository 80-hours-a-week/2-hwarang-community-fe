/**
 * 게시글 목록 페이지 JavaScript
 */

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() {
    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
    }

    let currentPage = 1;
    let isLoading = false;
    let hasMorePosts = true;

    // 게시글 작성 버튼 클릭 이벤트
    const createButton = document.querySelector('.btn-create-post');
    if (createButton) {
        createButton.addEventListener('click', function() {
            // TODO: 게시글 작성 페이지로 이동
            console.log('게시글 작성 버튼 클릭');
        });
    }

    // 초기 게시글 로드
    loadPosts();

    // 무한 스크롤 이벤트 리스너
    window.addEventListener('scroll', function() {
        if (isLoading || !hasMorePosts) return;

        const scrollTop = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // 스크롤이 하단 200px 이내에 도달하면 다음 페이지 로드
        if (scrollTop + windowHeight >= documentHeight - 200) {
            loadPosts();
        }
    });

    /**
     * 게시글 목록 로드
     */
    function loadPosts() {
        if (isLoading) return;

        isLoading = true;
        showLoading();

        // TODO: 실제 API 호출로 교체
        // 임시 테스트 데이터
        setTimeout(() => {
            const testPosts = generateTestPosts(10);
            renderPosts(testPosts);
            currentPage++;
            isLoading = false;
            hideLoading();

            // 테스트: 3페이지 이후에는 더 이상 로드하지 않음
            if (currentPage > 3) {
                hasMorePosts = false;
            }
        }, 500);
    }

    /**
     * 게시글 렌더링
     */
    function renderPosts(posts) {
        const container = document.getElementById('post-list-container');

        posts.forEach(post => {
            const postHTML = PostItem(post);
            container.insertAdjacentHTML('beforeend', postHTML);
        });

        // 게시글 클릭 이벤트 추가
        const postItems = container.querySelectorAll('.post-item');
        postItems.forEach(item => {
            item.addEventListener('click', function() {
                // TODO: 게시글 상세 페이지로 이동
                console.log('게시글 클릭');
            });
        });
    }

    /**
     * 로딩 표시
     */
    function showLoading() {
        const loadingIndicator = document.getElementById('loading-indicator');
        if (loadingIndicator) {
            loadingIndicator.style.display = 'block';
        }
    }

    /**
     * 로딩 숨김
     */
    function hideLoading() {
        const loadingIndicator = document.getElementById('loading-indicator');
        if (loadingIndicator) {
            loadingIndicator.style.display = 'none';
        }
    }

    /**
     * 테스트용 게시글 데이터 생성
     */
    function generateTestPosts(count) {
        const posts = [];
        const titles = [
            '오늘 날씨 정말 좋네요!',
            '맛있는 점심 메뉴 추천 부탁드립니다',
            '주말에 갈만한 곳 있을까요?',
            '이 영화 정말 재미있어요 추천합니다',
            '취미 생활로 뭐가 좋을까요?',
            '운동 시작하려는데 조언 부탁드려요',
            '책 추천 받습니다!',
            '좋은 하루 되세요',
            '질문이 있습니다',
            '정보 공유합니다'
        ];

        const contents = [
            '오늘 날씨가 정말 화창하네요. 산책하기 딱 좋은 날씨입니다.',
            '점심 메뉴 고민 중인데 추천 좀 해주세요!',
            '주말에 가족들과 나들이 가려고 하는데 어디가 좋을까요?',
            '어제 본 영화가 정말 재미있었어요. 강력 추천합니다!',
            '새로운 취미를 시작하고 싶은데 추천해주세요.',
            '운동을 시작하려고 하는데 어떤 운동이 좋을까요?',
            '요즘 읽을만한 책 추천 부탁드립니다.',
            '모두들 좋은 하루 보내세요!',
            '궁금한 게 있어서 질문 올립니다.',
            '유용한 정보가 있어서 공유합니다.'
        ];

        const nicknames = ['김철수', '이영희', '박민수', '정수진', '최동욱', '강미나', '윤서준', '임하늘'];

        for (let i = 0; i < count; i++) {
            const randomIndex = Math.floor(Math.random() * titles.length);
            posts.push({
                title: titles[randomIndex],
                content: contents[randomIndex],
                user_nickname: nicknames[Math.floor(Math.random() * nicknames.length)],
                create_at: '2026-01-23',
                like_count: Math.floor(Math.random() * 100),
                view_count: Math.floor(Math.random() * 500),
                comment_count: Math.floor(Math.random() * 30)
            });
        }

        return posts;
    }
});
