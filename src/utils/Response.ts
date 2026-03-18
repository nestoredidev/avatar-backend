export type ApiStatus = "success" | "error";

export interface ApiResponse<T = unknown> {
    status: ApiStatus;
    message: string;
    data?: T;
}

export function successResponse<T>(message: string, data?: T): ApiResponse<T> {
    return {
        status: "success",
        message,
        ...(data !== undefined ? {data} : {}),
    };
}

export function errorResponse<T = unknown>(
    message: string,
    data?: T
): ApiResponse<T> {
    return {
        status: "error",
        message,
        ...(data !== undefined ? {data} : {}),
    };
}