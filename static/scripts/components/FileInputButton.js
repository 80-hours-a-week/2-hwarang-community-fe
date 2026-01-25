/* 파일 선택 버튼 컴포넌트 */

/**
 * 파일 선택 버튼 컴포넌트 HTML 생성 함수
 *
 * ⚠️ 사용 전 필수: HTML에 CSS 연결 필요
 * <link rel="stylesheet" href="/static/styles/components/file_input_button_style.css">
 *
 * @param {Object} [data={}]            인자
 * @param {string} data.id              input id (기본값: 'file-input')
 * @param {string} data.name            input name (기본값: 'file')
 * @param {string} data.accept          허용 파일 타입 (기본값: 'image/*')
 * @param {string} data.placeholder     파일명 placeholder (기본값: '선택된 파일 없음')
 * @returns {string}                    HTML 문자열
 */

function FileInputButton(data = {}) {
    const id = data.id || 'file-input';
    const name = data.name || 'file';
    const accept = data.accept || 'image/*';
    const placeholder = data.placeholder || '선택된 파일 없음';

    return `
        <div class="file-input-wrapper" data-file-input-id="${id}">
            <input type="file" id="${id}" name="${name}" accept="${accept}" class="file-input">
            <button type="button" class="btn-file-select">파일 선택</button>
            <span class="file-name">${placeholder}</span>
        </div>
    `;
}
