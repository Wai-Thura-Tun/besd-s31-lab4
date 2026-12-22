import { Router, Request, Response, NextFunction } from "express";
import { AppError, Customer, CustomerInput, customerStore } from "../types/domain.types";

const customerRouter = Router()
let nextCustomerId = Math.max(...customerStore.map((customer) => customer.id, 0)) + 1

customerRouter.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        status: 200,
        data: customerStore,
    })
})

customerRouter.post("/", (req: Request, res: Response, next: NextFunction) => {
    const input = req.body as Partial<CustomerInput>
    const validationError = validateCustomer(input)
    if (validationError) {
        return next(new AppError(validationError, 400))
    }

    const created: Customer = {
        id: nextCustomerId++,
        fullName: input.fullName!,
        email: input.email!,
        phone: input.phone ?? "",
    }
    customerStore.push(created)
    res.status(201).json(created)
})

function validateCustomer(input: Partial<CustomerInput>): string | null {
    if (typeof input.fullName !== "string" || input.fullName.trim().length < 2) {
        return "fullName must contain at least 2 characters"
    }
    if (typeof input.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
        return "email must be a valid address"
    }
    if (input.phone !== undefined && typeof input.phone !== "string") {
        return "phone must be a string"
    }
    return null
}

export default customerRouter