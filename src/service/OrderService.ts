// backend/src/service/OrderService.ts
import {CreateOrderDto} from "../dto/OrderDto.js";
import {AppDataSource} from "../config/configuration.js";
import {OrderEntity} from "../entities/OrderEntity.js";
import {UserEntity} from "../entities/UserEntity.js";
import {OrderItemEntity} from "../entities/OrderItemEntity.js";

const orderRepo = AppDataSource.getRepository(OrderEntity);
const orderItemRepo = AppDataSource.getRepository(OrderItemEntity);
const userRepo = AppDataSource.getRepository(UserEntity);

export async function CreateOrderService(data: CreateOrderDto) {
    // 1. Verificar que el usuario exista (opcional pero recomendado)
    const user = await userRepo.findOne({where: {id: data.userId}});
    if (!user) {
        throw new Error("USER_NOT_FOUND");
    }

    // 2. Crear la orden con sus items
    const order = orderRepo.create({
        user,          // relación a UserEntity
        total: data.total,
        items: data.items.map((item) => ({
            productId: item.productId, // número, no objeto
            quantity: item.quantity,
            sku: item.sku,
            price: item.price,
        })),
    });

    // 3. Guardar: gracias a cascade en OrderEntity.items, también guarda items
    await orderRepo.save(order);

    return order;
}


export async function GetOrderByUserId(userId: number) {
    const orders = await orderRepo.find({
        where: {user: {id: userId}},
        relations: ["items", "user"],
    });

    if (orders.length === 0) {
        throw new Error("ORDERS_NOT_FOUND");
    }
    return orders;
}


export async function DeleteOrderByItemId(itemId: string) {
    // 1. Buscar el item con su orden
    const item = await orderItemRepo.findOne({
        where: {id: itemId},
        relations: ["order"],
    });

    if (!item) {
        throw new Error("ORDER_ITEM_NOT_FOUND");
    }

    // Opcional: guardar referencia a la orden para recalcular total
    const order = item.order;

    // 2. Borrar el item
    await orderItemRepo.delete(itemId);

    // 3. Recalcular el total de la orden
    if (order) {
        const itemsRestantes = await orderItemRepo.find({
            where: {order: {id: order.id}},
        });

        // Aquí decides cómo se calcula el total.
        const nuevoTotal = itemsRestantes.reduce(
            (acc, it) => acc + (it.price || 0) * (it.quantity || 0),
            0,
        );

        order.total = nuevoTotal;
        await orderRepo.save(order);
    }
}