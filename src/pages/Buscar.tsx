import React, { useState } from 'react';
import { Search as SearchIcon, Dumbbell, Play, UtensilsCrossed, Snowflake, Cake } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Input } from '@/components/ui/input';
import { workouts } from '@/data/workouts';
import { exercises } from '@/data/exercises';
import { airFryerRecipes } from '@/data/airFryerRecipes';
import { viandasRecipes } from '@/data/viandasRecipes';
import { pastelesRecipes } from '@/data/pastelesRecipes';
import { cn } from '@/lib/utils';

interface SearchResult {
  id: string;
  title: string;
  category: string;
  type: 'workout' | 'exercise' | 'recipe' | 'vianda' | 'pastel';
  subtitle?: string;
}

const typeConfig = {
  workout: { icon: Dumbbell, color: 'text-orange-500', bg: 'bg-orange-100' },
  exercise: { icon: Play, color: 'text-blue-500', bg: 'bg-blue-100' },
  recipe: { icon: UtensilsCrossed, color: 'text-amber-500', bg: 'bg-amber-100' },
  vianda: { icon: Snowflake, color: 'text-cyan-500', bg: 'bg-cyan-100' },
  pastel: { icon: Cake, color: 'text-pink-500', bg: 'bg-pink-100' },
};

const Buscar: React.FC = () => {
  const [query, setQuery] = useState('');

  const searchAll = (q: string): SearchResult[] => {
    if (!q.trim()) return [];
    
    const lowerQ = q.toLowerCase();
    const results: SearchResult[] = [];

    // Search workouts
    workouts.forEach(w => {
      if (w.name.toLowerCase().includes(lowerQ) || w.muscles.some(m => m.toLowerCase().includes(lowerQ))) {
        results.push({
          id: w.id,
          title: w.name,
          category: 'Entrenamientos',
          type: 'workout',
          subtitle: w.muscles.join(', '),
        });
      }
    });

    // Search exercises
    exercises.forEach(e => {
      if (e.name.toLowerCase().includes(lowerQ) || e.primaryMuscles.some(m => m.toLowerCase().includes(lowerQ))) {
        results.push({
          id: e.id,
          title: e.name,
          category: 'Ejercicios',
          type: 'exercise',
          subtitle: e.primaryMuscles.join(', '),
        });
      }
    });

    // Search air fryer recipes
    airFryerRecipes.forEach(r => {
      if (r.name.toLowerCase().includes(lowerQ) || r.ingredients.some(i => i.toLowerCase().includes(lowerQ))) {
        results.push({
          id: r.id,
          title: r.name,
          category: 'Air Fryer',
          type: 'recipe',
          subtitle: `${r.calories} kcal`,
        });
      }
    });

    // Search viandas
    viandasRecipes.forEach(r => {
      if (r.name.toLowerCase().includes(lowerQ) || r.ingredients.some(i => i.toLowerCase().includes(lowerQ))) {
        results.push({
          id: r.id,
          title: r.name,
          category: 'Viandas',
          type: 'vianda',
          subtitle: `${r.calories} kcal`,
        });
      }
    });

    // Search pasteles
    pastelesRecipes.forEach(r => {
      if (r.name.toLowerCase().includes(lowerQ) || r.ingredients.some(i => i.toLowerCase().includes(lowerQ))) {
        results.push({
          id: r.id,
          title: r.name,
          category: 'Pasteles',
          type: 'pastel',
          subtitle: `${r.calories} kcal`,
        });
      }
    });

    return results.slice(0, 50); // Limit results
  };

  const results = searchAll(query);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <SectionHeader
        title="Buscar"
        description="Encuentra cualquier contenido en la app"
        icon={SearchIcon}
        showPrint={false}
      />

      {/* Search Input */}
      <div className="relative mb-8">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Buscar rutinas, ejercicios, recetas, ingredientes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-12 h-14 text-lg rounded-xl"
          autoFocus
        />
      </div>

      {/* Results */}
      {query && results.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          No se encontraron resultados para "{query}"
        </div>
      ) : query ? (
        <>
          <p className="text-sm text-muted-foreground mb-4">
            {results.length} resultados encontrados
          </p>
          <div className="space-y-2">
            {results.map((result, index) => {
              const config = typeConfig[result.type];
              const Icon = config.icon;

              return (
                <div
                  key={`${result.type}-${result.id}`}
                  className="flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:bg-accent/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${index * 0.02}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', config.bg)}>
                      <Icon className={cn('w-5 h-5', config.color)} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{result.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {result.category}
                        {result.subtitle && ` • ${result.subtitle}`}
                      </p>
                    </div>
                  </div>
                  <FavoriteButton
                    item={{
                      id: result.id,
                      type: result.type,
                      title: result.title,
                      category: result.category,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <SearchIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            ¿Qué estás buscando?
          </h3>
          <p className="text-muted-foreground">
            Busca por nombre de ejercicio, rutina, receta o ingrediente
          </p>
        </div>
      )}
    </div>
  );
};

export default Buscar;
