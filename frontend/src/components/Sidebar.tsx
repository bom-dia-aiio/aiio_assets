import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, FolderTree, FileText, Settings } from 'lucide-react';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/assets', label: 'Ativos', icon: Package },
  { path: '/categories', label: 'Categorias', icon: FolderTree },
  { path: '/reports', label: 'Relatórios', icon: FileText },
  { path: '/settings', label: 'Configurações', icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-bg-2 border-r border-stroke flex flex-col">
      <div className="p-6 border-b border-stroke">
        <h1 className="text-2xl font-heading font-bold text-primary">AIIO</h1>
        <p className="text-sm text-muted mt-1">Assets</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-card
                transition-all duration-200
                ${isActive
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'text-muted hover:text-text hover:bg-panel'
                }
              `}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

