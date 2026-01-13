import React from 'react';
import { NavLink } from 'react-router-dom';
import { Dumbbell, UtensilsCrossed, Snowflake, Cake, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Inicio' },
  { to: '/entrenamientos', icon: Dumbbell, label: 'Entreno' },
  { to: '/air-fryer', icon: UtensilsCrossed, label: 'Air Fryer' },
  { to: '/viandas', icon: Snowflake, label: 'Viandas' },
  { to: '/pasteles', icon: Cake, label: 'Pasteles' },
];

export const MobileNav: React.FC = () => {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 no-print">
      <div className="flex items-center justify-around py-2 px-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 min-w-[60px]',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200',
                  isActive ? 'gradient-primary shadow-primary' : 'bg-transparent'
                )}>
                  <item.icon className={cn('w-5 h-5', isActive ? 'text-primary-foreground' : '')} />
                </div>
                <span className={cn(isActive ? 'text-primary font-semibold' : '')}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
