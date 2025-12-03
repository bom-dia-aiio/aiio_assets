import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Error:', err);

  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: err.errors
    });
  }

  if (err.code === '23505') {
    return res.status(409).json({
      error: 'Registro duplicado',
      message: 'Já existe um registro com esses dados'
    });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Erro interno do servidor'
  });
}

