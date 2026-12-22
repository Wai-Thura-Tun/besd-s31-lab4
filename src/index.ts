import express, { type Express, type Request, type Response } from "express";

const app: Express = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.get("/", (req: Request, res: Response) => {
    res.send("Welcome To Online Store API, [LAB4]")
})

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT)
})