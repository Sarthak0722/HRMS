import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { createErrorResponse } from 'shared';

const departmentSchema = z.object({
  name: z.string().min(1, 'Department name is required'),
  description: z.string().optional(),
  managerId: z.string().uuid().optional()
});

export const validateDepartment = (req: Request, res: Response, next: NextFunction) => {
  try {
    departmentSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors.map(err => err.message).join(', ');
      return res.status(400).json(createErrorResponse(errorMessage));
    }
    res.status(400).json(createErrorResponse('Invalid request data'));
  }
};
