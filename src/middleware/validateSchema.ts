import { Request, Response, NextFunction } from "express";
import { ZodSchema, z } from "zod";

export function validateSchema<T extends ZodSchema<any>>(schema: T) {
   return (req: Request, res: Response, next: NextFunction) => {

    const source = req.method === "GET" ? req.query : req.body;
    const result = schema.safeParse(source);

    if (!result.success) {
      return res.status(400).json({
        ok: false,
        message: "Invalid query parameters",
        errors: result.error.flatten().fieldErrors,
      });
    }

    if (req.method === "GET") {
      req.validatedQuery = result.data as z.infer<T>;
    } else {
      req.validatedBody = result.data as z.infer<T>;
    }

    next();
  };
}
