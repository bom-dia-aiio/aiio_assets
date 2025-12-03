import { z } from 'zod';

export const createAssetSchema = z.object({
  codigo: z.string().min(1, 'Código é obrigatório'),
  nome: z.string().min(1, 'Nome é obrigatório'),
  categoria_id: z.string().uuid().nullable().optional(),
  data_aquisicao: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida'),
  valor_aquisicao: z.number().positive('Valor deve ser positivo'),
  valor_residual: z.number().min(0).default(0),
  vida_util_meses: z.number().int().positive('Vida útil deve ser positiva'),
  metodo_depreciacao: z.enum(['linear']).default('linear'),
  localizacao: z.string().optional(),
  responsavel: z.string().optional(),
  status: z.enum(['ativo', 'baixado', 'manutencao']).default('ativo'),
  observacoes: z.string().optional()
});

export const updateAssetSchema = createAssetSchema.partial();

export type CreateAssetInput = z.infer<typeof createAssetSchema>;
export type UpdateAssetInput = z.infer<typeof updateAssetSchema>;

