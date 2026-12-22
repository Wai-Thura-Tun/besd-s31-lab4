import express, { NextFunction, Router, type Express, type Request, type Response } from "express";
import path from "node:path";
import swaggerUi from 'swagger-ui-express'
import YAML from "yamljs";
import customerRouter from "./routes/customers.route";
import { AppError } from "./types/domain.types";
import { stat } from "node:fs";
const app: Express = express()
const PORT = process.env.PORT || 3000
const swaggerDocument = YAML.load(path.join(process.cwd(), 'openapi.yaml'))

app.use(express.json())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
app.get("/", (req: Request, res: Response) => {
    res.send("Welcome To Online Store API, [LAB4]")
})

const v1Router = Router()
app.use("/api/v1", v1Router)

// Fallback
app.use((req: Request, res: Response, next: NextFunction) => {
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404))
})

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    const statusCode = err instanceof AppError ? err.statusCode : 500
    res.status(statusCode).json({
        status: 'error',
        message: err.message || 'Internal Server Error'
    })
})

v1Router.use("/customers",customerRouter)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
    console.log(`Swagger UI: http://localhost:${PORT}/api-docs`)
})