import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Edit, Trash2, Download, Search, Filter } from 'lucide-react';
import AssetModal from '../components/AssetModal';
import { api } from '../lib/api';
import { calcularDepreciacaoMensal } from '../lib/calc';

export default function Assets() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [assets, setAssets] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<any>(null);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category_id') || '');

  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setIsModalOpen(true);
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    loadData();
  }, [search, statusFilter, categoryFilter]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [assetsData, categoriesData] = await Promise.all([
        api.getAssets({
          search: search || undefined,
          status: statusFilter || undefined,
          category_id: categoryFilter || undefined,
        }),
        api.getCategories(),
      ]);
      setAssets(assetsData.data || []);
      setCategories(categoriesData || []);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: any) => {
    await api.createAsset(data);
    setIsModalOpen(false);
    loadData();
  };

  const handleUpdate = async (data: any) => {
    if (!editingAsset) return;
    await api.updateAsset(editingAsset.id, data);
    setIsModalOpen(false);
    setEditingAsset(null);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este ativo?')) return;
    await api.deleteAsset(id);
    loadData();
  };

  const handleBaixar = async (id: string) => {
    if (!confirm('Tem certeza que deseja baixar este ativo?')) return;
    await api.baixarAsset(id);
    loadData();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('pt-BR');
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      ativo: 'bg-green-500/20 text-green-400 border-green-500/30',
      manutencao: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      baixado: 'bg-red-500/20 text-red-400 border-red-500/30',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium border ${styles[status as keyof typeof styles] || ''}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading font-bold">Ativos</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-primary text-white rounded-card font-medium glow-hover"
        >
          Novo Ativo
        </button>
      </div>

      <div className="bg-panel backdrop-blur border border-stroke rounded-lg-card p-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={18} />
              <input
                type="text"
                placeholder="Buscar por nome ou código..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-bg-2 border border-stroke rounded-card text-text placeholder-muted focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-bg-2 border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
          >
            <option value="">Todos os status</option>
            <option value="ativo">Ativo</option>
            <option value="manutencao">Manutenção</option>
            <option value="baixado">Baixado</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 bg-bg-2 border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
          >
            <option value="">Todas as categorias</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="bg-panel border border-stroke rounded-lg-card p-6">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-bg-2 rounded"></div>
            ))}
          </div>
        </div>
      ) : assets.length === 0 ? (
        <div className="bg-panel border border-stroke rounded-lg-card p-12 text-center">
          <p className="text-muted">Nenhum ativo encontrado</p>
        </div>
      ) : (
        <div className="bg-panel backdrop-blur border border-stroke rounded-lg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-bg-2 border-b border-stroke">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Código</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Categoria</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Valor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Depreciação Mensal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke">
                {assets.map((asset) => {
                  const depreciacaoMensal = calcularDepreciacaoMensal(
                    Number(asset.valor_aquisicao),
                    Number(asset.valor_residual || 0),
                    asset.vida_util_meses
                  );

                  return (
                    <tr key={asset.id} className="hover:bg-bg-2/50 transition-colors">
                      <td className="px-6 py-4 text-text font-medium">{asset.codigo}</td>
                      <td className="px-6 py-4 text-text">{asset.nome}</td>
                      <td className="px-6 py-4 text-muted">{asset.categories?.nome || '-'}</td>
                      <td className="px-6 py-4 text-text">{formatCurrency(Number(asset.valor_aquisicao))}</td>
                      <td className="px-6 py-4 text-text">{formatCurrency(depreciacaoMensal)}</td>
                      <td className="px-6 py-4">{getStatusBadge(asset.status)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditingAsset(asset);
                              setIsModalOpen(true);
                            }}
                            className="p-2 text-muted hover:text-primary transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          {asset.status !== 'baixado' && (
                            <button
                              onClick={() => handleBaixar(asset.id)}
                              className="p-2 text-muted hover:text-yellow-400 transition-colors"
                              title="Baixar"
                            >
                              <Download size={16} />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(asset.id)}
                            className="p-2 text-muted hover:text-red-400 transition-colors"
                            title="Excluir"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AssetModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAsset(null);
        }}
        onSubmit={editingAsset ? handleUpdate : handleCreate}
        initialData={editingAsset}
        categories={categories}
      />
    </div>
  );
}

