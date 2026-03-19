import {Request, Response} from "express";
import {
    CreateUserService, DeleteUserService,
    GetUserByIdService,
    GetUsersByNameIgnoreCaseService, GetUsersPaginatedService,
    UpdateUserService
} from "../service/UserService.js";
import {successResponse, errorResponse} from "../utils/Response.js";


export const getUsersPaginated = async (req: Request, res: Response) => {
    try {
        // Query params, con valores por defecto
        const page = Number(req.query.page ?? 1);
        const size = Number(req.query.size ?? 10);
        const sort = (req.query.sort as string) || "id";
        const directionParam = (req.query.direction as string || "ASC").toUpperCase();

        const direction = directionParam === "DESC" ? "DESC" : "ASC";

        // Si quieres limitar a ciertos campos permitidos:
        const allowedSortFields = ["id", "name"] as const;
        const safeSort = allowedSortFields.includes(sort as any) ? sort : "id";

        const result = await GetUsersPaginatedService(
            page,
            size,
            safeSort as any,
            direction as "ASC" | "DESC",
        );

        return res.status(200).json(
            successResponse("Usuarios listados correctamente", {
                items: result.items.map((user) => ({
                    id: user.id,
                    name: user.name,
                })),
                meta: result.meta,
            }),
        );
    } catch (error: any) {
        console.error(error);
        return res
            .status(500)
            .json(errorResponse("Error listando usuarios"));
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const user = await CreateUserService(req.body);
        return res
            .status(201)
            .json(
                successResponse("Usuario creado correctamente", {
                    id: user.id,
                    name: user.name,
                })
            );
    } catch (error: any) {
        // Error no controlado
        console.error(error);
        return res
            .status(500)
            .json(errorResponse("Error creando usuario"));
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = await UpdateUserService(req.body, Number(id));
        return res
            .status(200)
            .json(
                successResponse("Usuario actualizado correctamente", {
                    id: user.id,
                    name: user.name,
                })
            );
    } catch (error: any) {
        if (error?.message === "USER_NOT_FOUND") {
            return res
                .status(404)
                .json(errorResponse("Usuario no encontrado"));
        }
        console.error(error);
        return res.status(500).json(errorResponse("Error actualizando usuario"));
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = await GetUserByIdService(Number(id));
        return res
            .status(200)
            .json(
                successResponse(
                    "Usuario encontrado correctamente", {
                        id: id,
                        name: user.name,
                    })
            );
    } catch (error: any) {
        if (error?.message === "USER_NOT_FOUND") {
            return res
                .status(404)
                .json(errorResponse("Usuario no encontrado"));
        }
        console.error(error);
        return res.status(500).json(errorResponse("Error en el usuario"));
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        await GetUserByIdService(Number(id));
        await DeleteUserService(Number(id));
        return res
            .status(200)
            .json(successResponse("Usuario eliminado correctamente"));
    } catch (error: any) {
        if (error?.message === "USER_NOT_FOUND") {
            return res
                .status(404)
                .json(errorResponse("Usuario no encontrado"));
        }
        console.error(error);
        return res.status(500).json(errorResponse("Error eliminando usuario"));
    }
};

export const getUsersByNameIgnoreCase = async (req: Request, res: Response) => {
    try {
        const rawName = req.query.name as string | undefined;

        if (!rawName) {
            return res
                .status(400)
                .json(errorResponse("El parámetro 'name' es requerido"));
        }

        const name = rawName.trim();

        if (!name) {
            return res
                .status(400)
                .json(errorResponse("El parámetro 'name' no puede estar vacío"));
        }

        // (Opcional) longitud mínima
        if (name.length < 2) {
            return res
                .status(400)
                .json(errorResponse("El parámetro 'name' debe tener al menos 2 caracteres"));
        }

        const users = await GetUsersByNameIgnoreCaseService(name);

        return res
            .status(200)
            .json(
                successResponse("Usuarios encontrados correctamente", {
                    items: users.map((user: any) => ({
                        id: user.id,
                        name: user.name,
                    })),
                }),
            );
    } catch (error: any) {
        console.error(error);
        return res
            .status(500)
            .json(errorResponse("Error buscando usuarios por nombre"));
    }
};

