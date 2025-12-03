import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { api } from '../lib/api';
import { calcularDepreciacaoMensal, mesesEntreDatas } from '../lib/calc';

export default function Reports() {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const data = await api.getAssets({ status: 'ativo' });
      setAssets(data.data || []);
    } catch (error) {
      console.error('Erro ao carregar ativos:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDepreciacaoForMonth = (asset: any) => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const targetDate = new Date(year, month - 1, 1);
    const aquisicaoDate = new Date(asset.data_aquisicao);

    if (targetDate < aquisicaoDate) {
      return 0;
    }

    const mesesDecorridos = mesesEntreDatas(aquisicaoDate, targetDate);
    
    if (mesesDecorridos >= asset.vida_util_meses) {
      return 0; // Já depreciou completamente
    }

    return calcularDepreciacaoMensal(
      Number(asset.valor_aquisicao),
      Number(asset.valor_residual || 0),
      asset.vida_util_meses
    );
  };

  const exportCSV = () => {
    const [year, month] = selectedMonth.split('-');
    const monthName = new Date(Number(year), Number(month) - 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

    const rows = [
      ['Código', 'Nome', 'Categoria', 'Valor de Aquisição', 'Depreciação Mensal', 'Status'],
      ...assets
        .filter(asset => asset.status === 'ativo')
        .map(asset => [
          asset.codigo,
          asset.nome,
          asset.categories?.nome || '-',
          Number(asset.valor_aquisicao).toFixed(2),
          getDepreciacaoForMonth(asset).toFixed(2),
          asset.status,
        ])
    ];

    const csv = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `agenda-depreciacao-${selectedMonth}.csv`;
    link.click();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const totalDepreciacao = assets
    .filter(asset => asset.status === 'ativo')
    .reduce((sum, asset) => sum + getDepreciacaoForMonth(asset), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading font-bold">Relatórios</h1>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-card font-medium glow-hover"
        >
          <Download size={18} />
          Exportar CSV
        </button>
      </div>

      <div className="bg-panel backdrop-blur border border-stroke rounded-lg-card p-6">
        <h2 className="text-xl font-heading font-bold mb-4">Agenda de Depreciação</h2>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-muted mb-2">
            Mês de Referência
          </label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 bg-bg-2 border border-stroke rounded-card text-text focus:outline-none focus:border-primary"
          />
        </div>

        <div className="mb-6 p-4 bg-bg-2 rounded-card">
          <p className="text-sm text-muted mb-1">Depreciação Total do Mês</p>
          <p className="text-2xl font-heading font-bold text-primary">
            {formatCurrency(totalDepreciacao)}
          </p>
        </div>

        {loading ? (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-bg-2 rounded"></div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-bg-2 border-b border-stroke">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Código</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Categoria</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Valor de Aquisição</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Depreciação Mensal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke">
                {assets
                  .filter(asset => asset.status === 'ativo')
                  .map((asset) => {
                    const depreciacao = getDepreciacaoForMonth(asset);
                    return (
                      <tr key={asset.id} className="hover:bg-bg-2/50 transition-colors">
                        <td className="px-6 py-4 text-text font-medium">{asset.codigo}</td>
                        <td className="px-6 py-4 text-text">{asset.nome}</td>
                        <td className="px-6 py-4 text-muted">{asset.categories?.nome || '-'}</td>
                        <td className="px-6 py-4 text-text">{formatCurrency(Number(asset.valor_aquisicao))}</td>
                        <td className="px-6 py-4 text-text">{formatCurrency(depreciacao)}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

