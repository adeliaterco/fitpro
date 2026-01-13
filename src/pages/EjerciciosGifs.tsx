import React, { useState } from 'react';
import { Play, Search, ChevronRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Input } from '@/components/ui/input';
import { exerciseCategories, exercises, getExercisesByCategory } from '@/data/exercises';
import { cn } from '@/lib/utils';

const EjerciciosGifs: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null);

  const filteredExercises = selectedCategory
    ? getExercisesByCategory(selectedCategory)
    : searchQuery
    ? exercises.filter(e => 
        e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.primaryMuscles.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const showExercises = selectedCategory || searchQuery;

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      <SectionHeader
        title="Biblioteca de Ejercicios"
        description="275 ejercicios con GIFs demostrativos"
        icon={Play}
      />

      {/* Search */}
      <div className="relative mb-6 no-print">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Buscar ejercicio o músculo..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (e.target.value) setSelectedCategory(null);
          }}
          className="pl-12 h-12 rounded-xl"
        />
      </div>

      {!showExercises ? (
        /* Categories Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {exerciseCategories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="p-6 bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all text-center group animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{cat.count} ejercicios</p>
            </button>
          ))}
        </div>
      ) : (
        <>
          {/* Back Button & Category Name */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
              className="text-primary hover:underline text-sm"
            >
              ← Volver a categorías
            </button>
            {selectedCategory && (
              <span className="text-lg font-semibold text-foreground">
                {exerciseCategories.find(c => c.id === selectedCategory)?.name}
              </span>
            )}
          </div>

          {/* Exercises List */}
          <div className="space-y-3">
            {filteredExercises.map((exercise, index) => (
              <div
                key={exercise.id}
                className="bg-card rounded-xl border border-border shadow-card overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <div 
                  className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => setExpandedExercise(expandedExercise === exercise.id ? null : exercise.id)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <Play className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{exercise.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {exercise.primaryMuscles.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FavoriteButton
                        item={{
                          id: exercise.id,
                          type: 'exercise',
                          title: exercise.name,
                          category: exercise.category,
                        }}
                      />
                      <ChevronRight className={cn(
                        'w-5 h-5 text-muted-foreground transition-transform',
                        expandedExercise === exercise.id && 'rotate-90'
                      )} />
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedExercise === exercise.id && (
                  <div className="border-t border-border p-4 bg-muted/30 animate-fade-in">
                    {/* GIF Placeholder */}
                    <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center">
                        <Play className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">GIF demostrativo</p>
                      </div>
                    </div>

                    {/* Muscles */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">Músculos trabajados</h4>
                      <div className="flex flex-wrap gap-2">
                        {exercise.primaryMuscles.map(m => (
                          <span key={m} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {m} (principal)
                          </span>
                        ))}
                        {exercise.secondaryMuscles.map(m => (
                          <span key={m} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">Ejecución</h4>
                      <p className="text-sm text-muted-foreground">{exercise.description}</p>
                    </div>

                    {/* Common Mistakes */}
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">Errores comunes</h4>
                      <ul className="space-y-1">
                        {exercise.commonMistakes.map((mistake, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-destructive">✗</span>
                            {mistake}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredExercises.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No se encontraron ejercicios
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EjerciciosGifs;
