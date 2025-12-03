import { useEffect, useState } from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../lib/api';

const categorySchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  depreciacao_padrao_meses: z.number().int().positive().nullable().optional(),
});

type CategoryFormData = z.infer<typeof categorySchema>;

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
  });

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (editingCategory) {
      reset(editingCategory);
    } else {
      reset({ nome: '', depreciacao_padrao_meses: null });
    }
  }, [editingCategory, reset]);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const data = await api.getCategories();
      setCategories(data || []);
    } catch (error) {
      console.error('Erro ao carregar categorias:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: CategoryFormData) => {
    try {
      if (editingCategory) {
        await api.updateCategory(editingCategory.id, data);
      } else {
        await api.createCategory(data);
      }
      setIsModalOpen(false);
      setEditingCategory(null);
      reset();
      loadCategories();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar categoria');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta categoria?')) return;
    try {
      await api.deleteCategory(id);
      loadCategories();
    } catch (error: any) {
      alert(error.message || 'Erro ao excluir categoria');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading font-bold">Categorias</h1>
        <button
          onClick={() => {
            setEditingCategory(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-card font-medium glow-hover"
        >
          <Plus size={18} />
          Nova Categoria
        </button>
      </div>

      {loading ? (
        <div className="bg-panel border border-stroke rounded-lg-card p-6">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-bg-2 rounded"></div>
            ))}
          </div>
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-panel border border-stroke rounded-lg-card p-12 text-center">
          <p className="text-muted">Nenhuma categoria cadastrada</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-panel backdrop-blur border border-stroke rounded-lg-card p-6 glow-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-heading font-bold text-text">{category.nome}</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setEditingCategory(category);
                      setIsModalOpen(true);
                    }}
                    className="p-2 text-muted hover:text-primary transition-colors"
                    title="Editar"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="p-2 text-muted hover:text-red-400 transition-colors"
                    title="Excluir"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              {category.depreciacao_padrao_meses && (
                <p className="text-sm text-muted">
                  Depreciação padrão: {category.depreciacao_padrao_meses} meses
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur"
            onClick={() => {
              setIsModalOpen(false);
              setEditingCategory(null);
              reset();
            }}
          />
          <div className="relative bg-bg-2 border border-stroke rounded-lg-card p-6 w-full max-w-md z-10">
            <h2 className="text-2xl font-heading font-bold mb-6">
              {editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Depreciação Padrão (meses)
                </label>
                <input
                  type="number"
                  {...register('depreciacao_padrao_meses', { valueAsNumber: true })}
                  className="w-full px-4 py-2 bg-panel border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
                  placeholder="Opcional"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingCategory(null);
                    reset();
                  }}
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
      )}
    </div>
  );
}

