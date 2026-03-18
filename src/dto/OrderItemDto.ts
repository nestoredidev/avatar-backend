import {z} from "zod";

export const CreateOrderItemSchema = z.object({
    productId: z.number({message: "El id del producto es un numero positivo"}),
    quantity: z.number({message: "La cantidad es un numero positivo"}),
    price: z.number({message: "El precio es un numero positivo"}),
    sku: z.string({message: "El sku es un string"}),
})

export type OrderItemDto = z.infer<typeof CreateOrderItemSchema>;