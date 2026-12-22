export interface Customer {
    id: number
    fullName: string
    email: string
    phone: string
}

export interface CustomerInput {
    fullName: string
    email: string
    phone?: string
}

// Share in-memory for customer
export const customerStore: Customer[] = [
    {id: 1, fullName: "Wai", email: "wai@gmail.com", phone: "0632535632"},
    {id: 2, fullName: "May", email: "may@gmail.com", phone: "0912345678"}
]

// Handle error
export class AppError extends Error {
    public readonly statusCode: number

    constructor(message: string, statusCode: number = 500) {
        super(message)
        this.statusCode = statusCode
        Object.setPrototypeOf(this, AppError.prototype)
    }
}