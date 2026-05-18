import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const validate = (schema: any) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error: any) {
    if (error instanceof ZodError) {
      const zodError = error as any;
      return res.status(400).json({
        success: false,
        error: zodError.errors.map((e: any) => e.message).join(', '),
      });
    }
    next(error);
  }
};
