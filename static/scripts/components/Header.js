/* 헤더 컴포넌트 */

/**
 * 헤더 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/base/layout_style.css">
 * <link rel="stylesheet" href="/static/styles/base/text_style.css">
 *
 * @returns {string} HTML 문자열
 */

function Header() {
    return `
        <header class="page-header">
            <h1 class="main-title">아무말 대잔치</h1>
        </header>
        <hr class="divider">
    `;
}
