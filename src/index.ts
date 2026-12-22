import express, { type Express, type Request, type Response } from "express";
import path from "node:path";
import swaggerUi from 'swagger-ui-express'
import YAML from "yamljs";
const app: Express = express()
const PORT = process.env.PORT || 3000
const swaggerDocument = YAML.load(path.join(process.cwd(), 'openapi.yaml'))

app.use(express.json())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
app.get("/", (req: Request, res: Response) => {
    res.send("Welcome To Online Store API, [LAB4]")
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
    console.log(`Swagger UI: http://localhost:${PORT}/api-docs`)
})