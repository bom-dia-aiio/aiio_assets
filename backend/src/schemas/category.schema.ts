import { z } from 'zod';

export const createCategorySchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  depreciacao_padrao_meses: z.number().int().positive().nullable().optional()
});

export const updateCategorySchema = createCategorySchema.partial();

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

