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

@app.get("/posts")
async def post_list_page():
    return FileResponse("templates/post_list_template.html")

@app.get("/posts/{post_id}")
async def post_detail_page(post_id: int):
    return FileResponse("templates/post_detail_template.html")

@app.get("/test")
async def test_components():
    return FileResponse("templates/test_components.html")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
