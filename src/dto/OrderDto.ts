import {z} from "zod";
import {CreateOrderItemSchema} from "./OrderItemDto.js";

export const CreateOrderSchema = z.object({
    userId: z.number({message: "El id es un numero positivo"}),
    total: z.number({message: "El total es un numero positivo"}),
    items: z.array(
        CreateOrderItemSchema
    )
})

export type CreateOrderDto = z.infer<typeof CreateOrderSchema>;