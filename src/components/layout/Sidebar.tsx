import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Dumbbell, 
  UtensilsCrossed, 
  Snowflake, 
  Cake, 
  Home, 
  Heart, 
  Search,
  LogOut,
  User
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Inicio' },
  { to: '/entrenamientos', icon: Dumbbell, label: 'Entrenamientos' },
  { to: '/air-fryer', icon: UtensilsCrossed, label: 'Air Fryer' },
  { to: '/viandas', icon: Snowflake, label: 'Viandas' },
  { to: '/pasteles', icon: Cake, label: 'Pasteles' },
  { to: '/favoritos', icon: Heart, label: 'Favoritos' },
  { to: '/buscar', icon: Search, label: 'Buscar' },
];

export const Sidebar: React.FC = () => {
  const { email, logout } = useAuth();
  const location = useLocation();

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border h-screen fixed left-0 top-0 no-print">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-primary">
            <Dumbbell className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-foreground">Fit Total Pro</h1>
            <p className="text-xs text-muted-foreground">Tu guía fitness completa</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'gradient-primary text-primary-foreground shadow-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-xl mb-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground">Conectado como</p>
            <p className="text-sm font-medium text-foreground truncate">{email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
};
