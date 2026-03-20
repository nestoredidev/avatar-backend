import {z} from "zod";
import {CreateOrderItemSchema} from "./OrderItemDto.js";

export const CreateOrderSchema = z.object({
    userId: z.number({message: "El id es un numero positivo"}),
    total: z.number()
        .positive({ message: "El total debe ser positivo" })
        .refine((val) => Number(val.toFixed(2)) === val, {
            message: "El total debe tener máximo 2 decimales",
        }),
    items: z.array(
        CreateOrderItemSchema
    )
})

export type CreateOrderDto = z.infer<typeof CreateOrderSchema>;