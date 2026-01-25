/* 회원가입 페이지 */

console.log('📄 signup.js 로드됨');

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ DOMContentLoaded 이벤트 발생');

    // Header 렌더링
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
        console.log('✅ Header 렌더링 완료');
    }

    const signupForm = document.querySelector('.login-form');
    console.log('signupForm 요소:', signupForm);

    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            console.log('🔘 회원가입 버튼 클릭됨 - submit 이벤트 발생');
            e.preventDefault();
            await handleSignup();
        });
        console.log('✅ 회원가입 form submit 이벤트 리스너 등록 완료');
    } else {
        console.error('❌ .login-form 요소를 찾을 수 없습니다!');
    }

    // 로그인 하러가기 버튼
    const loginButton = document.querySelector('.btn-signup');
    if (loginButton) {
        loginButton.addEventListener('click', () => {
            window.location.href = '/';
        });
        console.log('✅ 로그인 하러가기 버튼 이벤트 리스너 등록 완료');
    }
});

// 회원가입 처리
async function handleSignup() {
    console.log('🚀 handleSignup() 함수 실행 시작');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const passwordConfirm = document.getElementById('password-confirm').value;
    const nickname = document.getElementById('nickname').value.trim();

    console.log('입력된 데이터:', { email, password: '***', passwordConfirm: '***', nickname });

    // 이메일 유효성 검사
    if (!validateEmail(email)) {
        console.log('❌ 이메일 유효성 검사 실패');
        alert('이메일 형식이 올바르지 않습니다. (5~256자, 이메일 형식)');
        return;
    }
    console.log('✅ 이메일 유효성 검사 통과');

    // 비밀번호 유효성 검사
    if (!validatePassword(password)) {
        console.log('❌ 비밀번호 유효성 검사 실패');
        alert('비밀번호는 8~20자이며, 대문자, 소문자, 숫자, 특수문자를 각각 1개 이상 포함해야 합니다.');
        return;
    }
    console.log('✅ 비밀번호 유효성 검사 통과');

    // 비밀번호 확인
    if (password !== passwordConfirm) {
        console.log('❌ 비밀번호 확인 불일치');
        alert('비밀번호가 일치하지 않습니다.');
        return;
    }
    console.log('✅ 비밀번호 확인 일치');

    // 닉네임 유효성 검사
    if (!validateNickname(nickname)) {
        console.log('❌ 닉네임 유효성 검사 실패');
        alert('닉네임은 2~10자의 한글, 영문, 숫자만 사용 가능합니다.');
        return;
    }
    console.log('✅ 닉네임 유효성 검사 통과');

    // 요청 URL 및 데이터 확인
    const requestUrl = API_ENDPOINTS.signup;
    const requestData = {
        email: email,
        password: password,
        nickname: nickname
    };

    console.log('=== 회원가입 요청 정보 ===');
    console.log('URL:', requestUrl);
    console.log('Method: POST');
    console.log('Request Body:', JSON.stringify(requestData, null, 2));
    console.log('========================');

    try {
        const response = await fetch(requestUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(requestData)
        });

        console.log('=== 응답 정보 ===');
        console.log('Status:', response.status);
        console.log('Status Text:', response.statusText);

        const headers = Object.fromEntries(response.headers.entries());
        console.log('Response Headers:', headers);

        // Set-Cookie 헤더 확인 (브라우저가 숨길 수 있음)
        console.log('Set-Cookie 헤더:', headers['set-cookie'] || '(브라우저가 숨김)');

        const data = await response.json();
        console.log('Response Body:', JSON.stringify(data, null, 2));

        if (response.ok) {
            console.log('=== 세션 정보 확인 ===');

            // 1️⃣ 응답 body에서 sessionId 확인
            const sessionId = data.data?.sessionId || data.sessionId;

            if (sessionId) {
                console.log('✅ 세션 ID:', sessionId);

                // 2️⃣ 원한다면 localStorage에 저장 가능 (쿠키에 이미 있으므로 선택사항)
                // localStorage.setItem('sessionId', sessionId);
            } else {
                console.log('⚠️ Response Body에 sessionId가 없습니다.');
                console.log('   BE에서 data.sessionId 필드를 추가해야 합니다.');
            }

            console.log('====================');

            alert(`회원가입이 완료되었습니다!\n세션 ID: ${sessionId || '확인 필요'}\n\n확인을 누르면 로그인 페이지로 이동합니다.`);

            console.log('🔄 로그인 페이지로 리다이렉트...');
            window.location.href = '/';
        } else {
            alert(`회원가입 실패: ${data.detail || '알 수 없는 오류'}`);
        }
        console.log('================');
    } catch (error) {
        console.error('=== 회원가입 오류 ===');
        console.error('Error:', error);
        console.error('===================');
        alert('서버와의 연결에 실패했습니다.');
    }
}
