import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Dumbbell, Play, UtensilsCrossed, Snowflake, Cake, Trash2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useFavorites, FavoriteItem } from '@/contexts/FavoritesContext';
import { cn } from '@/lib/utils';

const typeConfig: Record<FavoriteItem['type'], { icon: React.ElementType; color: string; label: string }> = {
  workout: { icon: Dumbbell, color: 'text-orange-500', label: 'Rutina' },
  exercise: { icon: Play, color: 'text-blue-500', label: 'Ejercicio' },
  recipe: { icon: UtensilsCrossed, color: 'text-amber-500', label: 'Air Fryer' },
  vianda: { icon: Snowflake, color: 'text-cyan-500', label: 'Vianda' },
  pastel: { icon: Cake, color: 'text-pink-500', label: 'Pastel' },
};

const Favoritos: React.FC = () => {
  const { favorites, removeFavorite } = useFavorites();

  const groupedFavorites = favorites.reduce((acc, fav) => {
    if (!acc[fav.type]) acc[fav.type] = [];
    acc[fav.type].push(fav);
    return acc;
  }, {} as Record<FavoriteItem['type'], FavoriteItem[]>);

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      <SectionHeader
        title="Mis Favoritos"
        description="Tu contenido guardado para acceso rápido"
        icon={Heart}
      />

      {favorites.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No tienes favoritos guardados
          </h3>
          <p className="text-muted-foreground mb-6">
            Explora el contenido y guarda lo que más te guste con el botón ❤️
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-primary-foreground rounded-xl font-medium"
          >
            Explorar contenido
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {(Object.keys(groupedFavorites) as FavoriteItem['type'][]).map(type => {
            const config = typeConfig[type];
            const Icon = config.icon;
            
            return (
              <div key={type} className="animate-fade-in">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
                  <Icon className={cn('w-5 h-5', config.color)} />
                  {config.label}s
                  <span className="text-sm text-muted-foreground font-normal">
                    ({groupedFavorites[type].length})
                  </span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupedFavorites[type].map(fav => (
                    <div
                      key={fav.id}
                      className="flex items-center justify-between p-4 bg-card rounded-xl border border-border"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className={cn('w-5 h-5 flex-shrink-0', config.color)} />
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate">{fav.title}</p>
                          {fav.category && (
                            <p className="text-xs text-muted-foreground">{fav.category}</p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => removeFavorite(fav.id)}
                        className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Favoritos;
