import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';

const assetSchema = z.object({
  codigo: z.string().min(1, 'Código é obrigatório'),
  nome: z.string().min(1, 'Nome é obrigatório'),
  categoria_id: z.string().uuid().nullable().optional(),
  data_aquisicao: z.string().min(1, 'Data é obrigatória'),
  valor_aquisicao: z.number().positive('Valor deve ser positivo'),
  valor_residual: z.number().min(0).default(0),
  vida_util_meses: z.number().int().positive('Vida útil deve ser positiva'),
  metodo_depreciacao: z.enum(['linear']).default('linear'),
  localizacao: z.string().optional(),
  responsavel: z.string().optional(),
  status: z.enum(['ativo', 'baixado', 'manutencao']).default('ativo'),
  observacoes: z.string().optional(),
});

type AssetFormData = z.infer<typeof assetSchema>;

interface AssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AssetFormData) => Promise<void>;
  initialData?: any;
  categories: any[];
}

export default function AssetModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  categories
}: AssetModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<AssetFormData>({
    resolver: zodResolver(assetSchema),
    defaultValues: initialData || {
      metodo_depreciacao: 'linear',
      status: 'ativo',
      valor_residual: 0,
    }
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        metodo_depreciacao: 'linear',
        status: 'ativo',
        valor_residual: 0,
      });
    }
  }, [initialData, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = async (data: AssetFormData) => {
    await onSubmit(data);
    if (!initialData) reset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur"
        onClick={onClose}
      />
      <div className="relative bg-bg-2 border border-stroke rounded-lg-card p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-bold">
            {initialData ? 'Editar Ativo' : 'Novo Ativo'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-muted hover:text-text transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Código *
              </label>
              <input
                {...register('codigo')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
              {errors.codigo && (
                <p className="text-sm text-red-400 mt-1">{errors.codigo.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Nome *
              </label>
              <input
                {...register('nome')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
              {errors.nome && (
                <p className="text-sm text-red-400 mt-1">{errors.nome.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-2">
              Categoria
            </label>
            <select
              {...register('categoria_id')}
              className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
            >
              <option value="">Sem categoria</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Data de Aquisição *
              </label>
              <input
                type="date"
                {...register('data_aquisicao')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
              {errors.data_aquisicao && (
                <p className="text-sm text-red-400 mt-1">{errors.data_aquisicao.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Valor de Aquisição *
              </label>
              <input
                type="number"
                step="0.01"
                {...register('valor_aquisicao', { valueAsNumber: true })}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
              {errors.valor_aquisicao && (
                <p className="text-sm text-red-400 mt-1">{errors.valor_aquisicao.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Valor Residual
              </label>
              <input
                type="number"
                step="0.01"
                {...register('valor_residual', { valueAsNumber: true })}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Vida Útil (meses) *
              </label>
              <input
                type="number"
                {...register('vida_util_meses', { valueAsNumber: true })}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
              {errors.vida_util_meses && (
                <p className="text-sm text-red-400 mt-1">{errors.vida_util_meses.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Status
              </label>
              <select
                {...register('status')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              >
                <option value="ativo">Ativo</option>
                <option value="manutencao">Manutenção</option>
                <option value="baixado">Baixado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Método de Depreciação
              </label>
              <select
                {...register('metodo_depreciacao')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
                disabled
              >
                <option value="linear">Linear</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Localização
              </label>
              <input
                {...register('localizacao')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-2">
                Responsável
              </label>
              <input
                {...register('responsavel')}
                className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-2">
              Observações
            </label>
            <textarea
              {...register('observacoes')}
              rows={3}
              className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-stroke rounded-card text-muted hover:text-text transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-primary text-white rounded-card font-medium glow-hover disabled:opacity-50"
            >
              {isSubmitting ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

