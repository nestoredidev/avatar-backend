// src/middlewares/validate.ts
import { Request, Response, NextFunction } from "express";
import { ZodTypeAny, ZodError } from "zod";

export const validate =
    (schema: ZodTypeAny) =>
        (req: Request, res: Response, next: NextFunction) => {
            try {
                req.body = schema.parse(req.body);
                next();
            } catch (error) {
                if (error instanceof ZodError) {
                    const formattedErrors = error.issues.map((err) => ({
                        field: err.path.join("."), //  campo
                        message: err.message,      //  mensaje
                    }));

                    return res.status(400).json({
                        status: "error",
                        message: "Validation failed",
                        errors: formattedErrors,
                    });
                }

                return res.status(500).json({
                    status: "error",
                    message: "Internal server error",
                    errors: [],
                });
            }
        };