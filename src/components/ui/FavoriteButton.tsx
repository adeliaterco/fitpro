import React from 'react';
import { Heart } from 'lucide-react';
import { useFavorites, FavoriteItem } from '@/contexts/FavoritesContext';
import { cn } from '@/lib/utils';

interface FavoriteButtonProps {
  item: FavoriteItem;
  className?: string;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({ item, className }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(item.id);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(item);
      }}
      className={cn(
        'p-2 rounded-full transition-all duration-200 hover:scale-110',
        favorited 
          ? 'text-primary bg-primary/10' 
          : 'text-muted-foreground hover:text-primary hover:bg-primary/10',
        className
      )}
      aria-label={favorited ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    >
      <Heart className={cn('w-5 h-5', favorited && 'fill-current')} />
    </button>
  );
};
