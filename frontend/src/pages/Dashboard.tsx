import { useEffect, useState } from 'react';
import { Package, DollarSign, TrendingDown, Wrench } from 'lucide-react';
import KpiCard from '../components/KpiCard';
import { api } from '../lib/api';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    try {
      const data = await api.getMetrics();
      setMetrics(data);
    } catch (error) {
      console.error('Erro ao carregar métricas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-heading font-bold">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-panel border border-stroke rounded-lg-card p-6 animate-pulse">
              <div className="h-4 bg-bg-2 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-bg-2 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-heading font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard
          title="Total de Ativos"
          value={metrics?.totalAtivos || 0}
          icon={<Package size={24} />}
        />
        <KpiCard
          title="Valor Total"
          value={formatCurrency(metrics?.valorTotal || 0)}
          icon={<DollarSign size={24} />}
        />
        <KpiCard
          title="Depreciação Mensal"
          value={formatCurrency(metrics?.depreciacaoMensalTotal || 0)}
          icon={<TrendingDown size={24} />}
        />
        <KpiCard
          title="Em Manutenção"
          value={metrics?.emManutencao || 0}
          icon={<Wrench size={24} />}
        />
      </div>

      <div className="bg-panel backdrop-blur border border-stroke rounded-lg-card p-6">
        <h2 className="text-xl font-heading font-bold mb-4">Resumo</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-heading font-bold text-primary">{metrics?.totalAtivos || 0}</p>
            <p className="text-sm text-muted mt-1">Ativos Ativos</p>
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-accent">{metrics?.baixados || 0}</p>
            <p className="text-sm text-muted mt-1">Baixados</p>
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-primary-2">{metrics?.emManutencao || 0}</p>
            <p className="text-sm text-muted mt-1">Manutenção</p>
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-accent">
              {formatCurrency(metrics?.depreciacaoMensalTotal || 0)}
            </p>
            <p className="text-sm text-muted mt-1">Depreciação/Mês</p>
          </div>
        </div>
      </div>
    </div>
  );
}

