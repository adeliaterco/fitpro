import React, { useState } from 'react';
import { Dumbbell, Filter, Clock, Target, ChevronRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { useBiotipo } from '@/contexts/BiotipoContext';
import { workouts, getWorkoutsByBiotipo } from '@/data/workouts';
import { cn } from '@/lib/utils';

const objetivos = [
  { id: 'all', label: 'Todos' },
  { id: 'masa', label: 'Ganar Masa' },
  { id: 'definicion', label: 'Definición' },
  { id: 'fuerza', label: 'Fuerza' },
  { id: 'perdida_grasa', label: 'Pérdida Grasa' },
  { id: 'tonificacion', label: 'Tonificación' },
  { id: 'rendimiento', label: 'Rendimiento' },
];

const niveles = [
  { id: 'all', label: 'Todos' },
  { id: 'principiante', label: 'Principiante' },
  { id: 'intermedio', label: 'Intermedio' },
  { id: 'avanzado', label: 'Avanzado' },
];

const PlantillasEntrenamiento: React.FC = () => {
  const { biotipo } = useBiotipo();
  const [selectedBiotipo, setSelectedBiotipo] = useState<string>(biotipo || 'all');
  const [selectedObjetivo, setSelectedObjetivo] = useState('all');
  const [selectedNivel, setSelectedNivel] = useState('all');
  const [expandedWorkout, setExpandedWorkout] = useState<string | null>(null);

  const filteredWorkouts = workouts.filter(w => {
    if (selectedBiotipo !== 'all' && w.biotipo !== selectedBiotipo) return false;
    if (selectedObjetivo !== 'all' && w.objetivo !== selectedObjetivo) return false;
    if (selectedNivel !== 'all' && w.level !== selectedNivel) return false;
    return true;
  });

  const levelColors = {
    principiante: 'bg-green-100 text-green-700',
    intermedio: 'bg-yellow-100 text-yellow-700',
    avanzado: 'bg-red-100 text-red-700',
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      <SectionHeader
        title="Plantillas de Entrenamiento"
        description="+100 rutinas organizadas por biotipo y objetivo"
        icon={Dumbbell}
      />

      {/* Filters */}
      <div className="bg-card rounded-xl border border-border p-4 mb-6 no-print">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Filtros</span>
        </div>

        <div className="space-y-4">
          {/* Biotipo Filter */}
          <div>
            <label className="text-xs text-muted-foreground mb-2 block">Biotipo</label>
            <div className="flex flex-wrap gap-2">
              {['all', 'ectomorfo', 'mesomorfo', 'endomorfo'].map(b => (
                <button
                  key={b}
                  onClick={() => setSelectedBiotipo(b)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    selectedBiotipo === b
                      ? 'gradient-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent'
                  )}
                >
                  {b === 'all' ? 'Todos' : b.charAt(0).toUpperCase() + b.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Objetivo Filter */}
          <div>
            <label className="text-xs text-muted-foreground mb-2 block">Objetivo</label>
            <div className="flex flex-wrap gap-2">
              {objetivos.map(obj => (
                <button
                  key={obj.id}
                  onClick={() => setSelectedObjetivo(obj.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    selectedObjetivo === obj.id
                      ? 'gradient-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent'
                  )}
                >
                  {obj.label}
                </button>
              ))}
            </div>
          </div>

          {/* Nivel Filter */}
          <div>
            <label className="text-xs text-muted-foreground mb-2 block">Nivel</label>
            <div className="flex flex-wrap gap-2">
              {niveles.map(n => (
                <button
                  key={n.id}
                  onClick={() => setSelectedNivel(n.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    selectedNivel === n.id
                      ? 'gradient-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent'
                  )}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground mb-4">
        {filteredWorkouts.length} rutinas encontradas
      </p>

      {/* Workouts List */}
      <div className="space-y-4">
        {filteredWorkouts.map((workout, index) => (
          <div
            key={workout.id}
            className="bg-card rounded-xl border border-border shadow-card overflow-hidden animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {/* Header */}
            <div 
              className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => setExpandedWorkout(expandedWorkout === workout.id ? null : workout.id)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', levelColors[workout.level])}>
                      {workout.level.charAt(0).toUpperCase() + workout.level.slice(1)}
                    </span>
                    <span className="text-xs text-muted-foreground capitalize">
                      {workout.biotipo}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground">{workout.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {workout.duration} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      {workout.muscles.slice(0, 2).join(', ')}
                      {workout.muscles.length > 2 && ` +${workout.muscles.length - 2}`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FavoriteButton
                    item={{
                      id: workout.id,
                      type: 'workout',
                      title: workout.name,
                      category: workout.biotipo || undefined,
                    }}
                  />
                  <ChevronRight className={cn(
                    'w-5 h-5 text-muted-foreground transition-transform',
                    expandedWorkout === workout.id && 'rotate-90'
                  )} />
                </div>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedWorkout === workout.id && (
              <div className="border-t border-border p-4 bg-muted/30 animate-fade-in">
                {/* Exercises Table */}
                <h4 className="font-medium text-foreground mb-3">Ejercicios</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 text-muted-foreground font-medium">Ejercicio</th>
                        <th className="text-center py-2 text-muted-foreground font-medium">Series</th>
                        <th className="text-center py-2 text-muted-foreground font-medium">Reps</th>
                        <th className="text-center py-2 text-muted-foreground font-medium">Descanso</th>
                      </tr>
                    </thead>
                    <tbody>
                      {workout.exercises.map((ex, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-3">
                            <span className="font-medium text-foreground">{ex.name}</span>
                            {ex.tips && (
                              <p className="text-xs text-muted-foreground mt-1">{ex.tips}</p>
                            )}
                          </td>
                          <td className="text-center text-foreground">{ex.sets}</td>
                          <td className="text-center text-foreground">{ex.reps}</td>
                          <td className="text-center text-foreground">{ex.rest}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Tips */}
                {workout.tips.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-medium text-foreground mb-2">Consejos</h4>
                    <ul className="space-y-1">
                      {workout.tips.map((tip, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredWorkouts.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No se encontraron rutinas con los filtros seleccionados
        </div>
      )}
    </div>
  );
};

export default PlantillasEntrenamiento;
