import {AppDataSource} from "../config/configuration.js";
import {CreateUserDto, UpdateUserDto} from "../dto/UserDto.js";

const repo = AppDataSource.getRepository("users");


export async function GetUsersPaginatedService(
    page: number = 1,
    size: number = 10,
    sort: "id" | "name" = "id",
    direction: "ASC" | "DESC" = "ASC",
) {
    // Normalizar page y size
    const safePage = page < 1 ? 1 : page;
    const safeSize = size < 1 ? 10 : size;
    const skip = (safePage - 1) * safeSize;

    // Construir orden (campo + dirección)
    const order: Record<string, "ASC" | "DESC"> = {
        [sort]: direction,
    };

    // findAndCount devuelve [items, total]
    const [users, total] = await repo.findAndCount({
        skip,
        take: safeSize,
        order,
    });

    const totalPages = Math.ceil(total / safeSize);

    return {
        items: users,
        meta: {
            page: safePage,
            size: safeSize,
            totalItems: total,
            totalPages,
            sort,
            direction,
        },
    };
}

export async function CreateUserService(data: CreateUserDto) {
    const user = repo.create(data);
    await repo.save(user);
    return user;
}

export async function UpdateUserService(data: UpdateUserDto, id: number) {
    const user = await repo.findOne({where: {id: id}});
    if (!user) {
        throw new Error("USER_NOT_FOUND");
    }
    repo.merge(user, data);
    await repo.save(user);
    return user;
}

export async function GetUserByIdService(id: number) {
    const user = await repo.findOne({where: {id}});
    if (!user) {
        throw new Error("USER_NOT_FOUND");
    }
    return user;
}

export async function DeleteUserService(id: number) {
    const result = await repo.delete(id);
    if (result.affected === 0) {
        throw new Error("USER_NOT_FOUND");
    }
}

export async function GetUsersByNameIgnoreCaseService(name: string) {
    const users = await repo
        .createQueryBuilder("user")
        .where("LOWER(user.name) LIKE LOWER(:name)", {name: `%${name}%`})
        .getMany();
    console.log("users", users);

    return users;
}