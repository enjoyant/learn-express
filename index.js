const express = require("express"); //express모듈 가져오기
const dotenv = require("dotenv");
const cors = require("cors");
const { users } = require("./data.js")

const app = express();

//cors에러처리
app.use(cors())  //모든 도메인 요청 허용함.

//JSON을 파싱하여 백엔드 코드에서 사용가능하게 설정
app.use(express.json())
app.use(express.urlencoded({ extended: true}))

//환경변수 로드
dotenv.config()

//CRUD
app.get("/", (req, res)=>{
    res.json({ message: "후츠릿 짱!!" })
})

//GET - 모든 데이터 조회
app.get("/users", (req, res)=>{
    //모든 사용자 데이터 조회
    res.json({ data: users })
})

//서버 실행
app.listen(8080, ()=>{
    console.log("Server Running!", process.env.PORT)
})