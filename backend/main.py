from fastapi import FastAPI
from models import User

app = FastAPI()


users = [ User(id=1,name="test",email="www@gmail.com",password="qwertyuiop"),
         User(id=2,name="test2",email="www2@gmail.com",password="qwertyuiop"),
         User(id=3,name="test3",email="www3@gmail.com",password="qwertyuiop"),
         User(id=4,name="test4",email="www4@gmail.com",password="qwertyuiop")]


@app.get("/")
def greet():
    return "Welcome to my server"


@app.get("/users")
def get_users():
    return users