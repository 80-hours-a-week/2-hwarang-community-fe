from fastapi import FastAPI, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import time
import json

app = FastAPI()

# 요청 로깅 미들웨어
@app.middleware("http")
async def log_requests(request: Request, call_next):
    # 요청 시작 시간
    start_time = time.time()

    # 요청 정보 출력
    print("\n" + "="*50)
    print(f"[FE 서버] 요청 수신")
    print(f"Method: {request.method}")
    print(f"URL: {request.url}")
    print(f"Path: {request.url.path}")
    print(f"Query Params: {dict(request.query_params)}")
    print(f"Headers: {dict(request.headers)}")

    # Body 읽기 (있을 경우)
    if request.method in ["POST", "PUT", "PATCH"]:
        try:
            body = await request.body()
            if body:
                body_str = body.decode('utf-8')
                try:
                    body_json = json.loads(body_str)
                    print(f"Request Body: {json.dumps(body_json, indent=2, ensure_ascii=False)}")
                except:
                    print(f"Request Body (raw): {body_str}")
        except:
            print("Request Body: (읽을 수 없음)")

    print("="*50 + "\n")

    # 응답 처리
    response = await call_next(request)

    # 처리 시간
    process_time = time.time() - start_time
    print(f"[FE 서버] 응답 완료 - 처리 시간: {process_time:.4f}초\n")

    return response

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def read_root():
    return FileResponse("templates/login_template.html")

@app.get("/signup")
async def signup_page():
    return FileResponse("templates/signup_template.html")

@app.get("/user/edit")
async def user_edit_page():
    return FileResponse("templates/user_edit_template.html")

@app.get("/user/password")
async def password_edit_page():
    return FileResponse("templates/password_edit_template.html")

@app.get("/posts")
async def post_list_page():
    return FileResponse("templates/post_list_template.html")

@app.get("/posts/create")
async def post_create_page():
    return FileResponse("templates/post_form_template.html")

@app.get("/posts/{post_id}")
async def post_detail_page(post_id: int):
    return FileResponse("templates/post_detail_template.html")

@app.get("/posts/{post_id}/edit")
async def post_edit_page(post_id: int):
    return FileResponse("templates/post_edit_template.html")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3000)
