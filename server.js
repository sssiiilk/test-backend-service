import express from "express";

const app = express();
app.use(express.json());
const PORT = 8080;

//get, post, put, delete
// app.get("/hello", (req, res) => {
//     res.json({message: "мяу мяу мяу"})
// })

function generateId() {
    
    return Math.random().toString(36).substring(2,10)
    
}

let todos = [];
app.get("/", (req, res) => {
    res.json(todos);
});

app.post("/todos", (req, res) => {
    const {text} = req.body;

    if (!text) {
        return res.status(400).json({error: "Введите задачу"})
    }

    const todo = {id: generateId, text}

    todos.push(todo)

    res.status(200).json(todo)
});


app.listen(PORT, ()=>{
    console.log("сервер запущен")
})