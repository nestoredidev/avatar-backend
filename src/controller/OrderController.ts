import {Request, Response} from "express";
import {
    CreateOrderService,
    DeleteOrderByItemId, GetAllOrdersService,
    GetOrderByUserId
} from "../service/OrderService.js";
import {errorResponse, successResponse} from "../utils/Response.js";


export const getAllOrders = async (req: Request, res: Response) => {
    try {
        const orders = await GetAllOrdersService();
        return res.status(200).json(
            successResponse("Ordenes obtenidas correctamente",
                orders.map((order) => ({
                    id: order.id,
                    user: {
                        id: order.user.id,
                        name: order.user.name,
                    },
                    total: order.total,
                    date: order.createdAt,
                    items: order.items.map((item) => ({
                        id: item.id,
                        productId: item.productId,
                        sku: item.sku,
                        price: item.price,
                        quantity: item.quantity,
                    })),
                }))
            )
        );
    } catch (err) {
        console.log(err);
        return res
            .status(500)
            .json(errorResponse("Error obteniendo los ordenes"));
    }
}

export const createOrder = async (req: Request, res: Response) => {
    try {
        const order = await CreateOrderService(req.body);
        console.log(order, "back");

        return res.status(201).json(
            successResponse("Orden creada correctamente", {
                id: order.id,
                userId: order.user.id,
                total: order.total,
                items: order.items.map((item) => ({
                    id: item.id,
                    productId: item.productId,
                    sku: item.sku,
                    price: item.price,
                })),
            }),
        );
    } catch (error: any) {
        if (error?.message === "USER_NOT_FOUND") {
            return res
                .status(404)
                .json(errorResponse("Usuario no encontrado para la orden"));
        }

        console.error(error);
        return res
            .status(500)
            .json(errorResponse("Error creando la orden"));
    }
};


export const getOrdersByUserId = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId;
        console.log(userId);
        const orders = await GetOrderByUserId(Number(userId));

        return res.status(200).json(
            successResponse("Órdenes obtenidas correctamente",orders.map((order) => ({
                id: order.id,
                user: {
                    id: order.user.id,
                    name: order.user.name,
                },
                total: order.total,
                date: order.createdAt,
                items: order.items.map((item) => ({
                    id: item.id,
                    productId: item.productId,
                    sku: item.sku,
                    price: item.price,
                    quantity: item.quantity,
                })),
            }))),
        );
    } catch (error: any) {
        if (error?.message === "ORDERS_NOT_FOUND") {
            return res
                .status(404)
                .json(errorResponse("No se encontraron órdenes para el usuario"));
        }

        console.error(error);
        return res
            .status(500)
            .json(errorResponse("Error obteniendo las órdenes"));
    }
};

export const deleteOrderByItemId = async (req: Request, res: Response) => {
    try {
        const itemId = req.params.itemId;
        const order = await DeleteOrderByItemId(itemId.toString());

        return res.status(200).json(
            successResponse("Orden eliminada correctamente", {
                order: order,
            }),
        );
    } catch (error: any) {
        if (error?.message === "ORDERS_NOT_FOUND") {
            return res
                .status(404)
                .json(errorResponse("No se encontró la orden para el item"));
        }

        console.error(error);
        return res
            .status(500)
            .json(errorResponse("Error eliminando la orden"));
    }
}