/* 액션 버튼 컴포넌트 */

/**
 * 액션 버튼 컴포넌트 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/action_button_style.css">
 *
 * @param {Object} [data={}]            인자
 * @param {string} data.text            버튼 텍스트
 * @param {string} data.type            버튼 타입 (기본값: 'button')
 * @param {string} data.className       추가 CSS 클래스 (기본값: '')
 * @returns {string}                    HTML 문자열
 */

function ActionButton(data = {}) {
    const text = data.text || '버튼';
    const type = data.type || 'button';
    const className = data.className || '';

    return `
        <button type="${type}" class="action-button ${className}">${text}</button>
    `;
}
