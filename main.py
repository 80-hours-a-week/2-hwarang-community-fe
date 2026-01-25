from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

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

@app.get("/test-connection")
async def test_connection_page():
    return FileResponse("templates/test_connection.html")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3000)
