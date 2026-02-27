import express from "express";

const app = express();
app.use(express.text());
const PORT = 8080;
//get, post, put, delete
// app.get("/hello", (req, res) => {
//     res.json({message: "мяу мяу мяу"})
// })

app.post("/hello", (req, res) => {
    const name = (req.body || "").trim();

    if (!name) {
        res.status(400).json({error: `Введите имя`})
    }
    res.status(200).json({message: `Hello ${name}`})
})



app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
});

