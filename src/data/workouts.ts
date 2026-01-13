import { Biotipo } from '@/contexts/BiotipoContext';

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  tips?: string;
}

export interface Workout {
  id: string;
  name: string;
  biotipo: Biotipo;
  objetivo: 'masa' | 'definicion' | 'fuerza' | 'perdida_grasa' | 'tonificacion' | 'rendimiento';
  duration: number;
  level: 'principiante' | 'intermedio' | 'avanzado';
  muscles: string[];
  exercises: Exercise[];
  tips: string[];
}

export const workouts: Workout[] = [
  // ECTOMORFOS - GANAR MASA
  {
    id: 'ecto-masa-1',
    name: 'Push Day - Volumen',
    biotipo: 'ectomorfo',
    objetivo: 'masa',
    duration: 50,
    level: 'intermedio',
    muscles: ['Pecho', 'Hombros', 'Tríceps'],
    exercises: [
      { name: 'Press de banca', sets: 4, reps: '8-10', rest: '90s', tips: 'Baja controlado, explota al subir' },
      { name: 'Press inclinado mancuernas', sets: 4, reps: '10-12', rest: '75s' },
      { name: 'Aperturas en polea', sets: 3, reps: '12-15', rest: '60s' },
      { name: 'Press militar', sets: 4, reps: '8-10', rest: '90s' },
      { name: 'Elevaciones laterales', sets: 4, reps: '12-15', rest: '60s' },
      { name: 'Fondos en paralelas', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Extensión tríceps polea', sets: 3, reps: '12-15', rest: '60s' },
    ],
    tips: ['Prioriza compuestos pesados', 'Come en superávit calórico', 'Descansa mínimo 48h entre sesiones del mismo grupo'],
  },
  {
    id: 'ecto-masa-2',
    name: 'Pull Day - Volumen',
    biotipo: 'ectomorfo',
    objetivo: 'masa',
    duration: 55,
    level: 'intermedio',
    muscles: ['Espalda', 'Bíceps', 'Antebrazos'],
    exercises: [
      { name: 'Dominadas lastradas', sets: 4, reps: '6-8', rest: '120s', tips: 'Si no puedes, usa banda elástica' },
      { name: 'Remo con barra', sets: 4, reps: '8-10', rest: '90s' },
      { name: 'Jalón al pecho', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Remo con mancuerna', sets: 3, reps: '10-12', rest: '60s' },
      { name: 'Face pulls', sets: 3, reps: '15-20', rest: '60s' },
      { name: 'Curl barra Z', sets: 4, reps: '10-12', rest: '60s' },
      { name: 'Curl martillo', sets: 3, reps: '12-15', rest: '60s' },
    ],
    tips: ['Enfócate en la contracción de espalda', 'Usa straps si el agarre falla', 'No uses momentum en curls'],
  },
  {
    id: 'ecto-masa-3',
    name: 'Leg Day - Potencia',
    biotipo: 'ectomorfo',
    objetivo: 'masa',
    duration: 60,
    level: 'intermedio',
    muscles: ['Cuádriceps', 'Isquiotibiales', 'Glúteos', 'Pantorrillas'],
    exercises: [
      { name: 'Sentadilla con barra', sets: 5, reps: '6-8', rest: '120s', tips: 'Rompe paralelo, espalda recta' },
      { name: 'Prensa de piernas', sets: 4, reps: '10-12', rest: '90s' },
      { name: 'Peso muerto rumano', sets: 4, reps: '8-10', rest: '90s' },
      { name: 'Extensiones de cuádriceps', sets: 3, reps: '12-15', rest: '60s' },
      { name: 'Curl femoral', sets: 3, reps: '12-15', rest: '60s' },
      { name: 'Hip thrust', sets: 4, reps: '10-12', rest: '75s' },
      { name: 'Elevación de talones', sets: 4, reps: '15-20', rest: '45s' },
    ],
    tips: ['Calienta bien las rodillas', 'Usa cinturón en sentadillas pesadas', 'Prioriza la técnica sobre el peso'],
  },
  {
    id: 'ecto-masa-4',
    name: 'Full Body - Fuerza',
    biotipo: 'ectomorfo',
    objetivo: 'masa',
    duration: 55,
    level: 'principiante',
    muscles: ['Todo el cuerpo'],
    exercises: [
      { name: 'Sentadilla goblet', sets: 3, reps: '10-12', rest: '90s' },
      { name: 'Press de banca con mancuernas', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Remo con barra', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Press militar', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Peso muerto rumano', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Plancha', sets: 3, reps: '45s', rest: '45s' },
    ],
    tips: ['Ideal para principiantes', 'Enfócate en aprender la técnica', 'Aumenta peso gradualmente'],
  },
  {
    id: 'ecto-masa-5',
    name: 'Upper Body - Hipertrofia',
    biotipo: 'ectomorfo',
    objetivo: 'masa',
    duration: 50,
    level: 'avanzado',
    muscles: ['Pecho', 'Espalda', 'Hombros', 'Brazos'],
    exercises: [
      { name: 'Press de banca', sets: 5, reps: '5', rest: '180s', tips: 'Carga pesada, técnica perfecta' },
      { name: 'Remo pendlay', sets: 5, reps: '5', rest: '180s' },
      { name: 'Press inclinado', sets: 4, reps: '8-10', rest: '90s' },
      { name: 'Dominadas', sets: 4, reps: '8-10', rest: '90s' },
      { name: 'Press Arnold', sets: 3, reps: '10-12', rest: '75s' },
      { name: 'Superserie: Curl barra + Press francés', sets: 3, reps: '10-12 c/u', rest: '60s' },
    ],
    tips: ['Sesión de alta intensidad', 'Requiere buena base de fuerza', 'Descansa 72h antes de repetir'],
  },

  // MESOMORFOS - EQUILIBRADO
  {
    id: 'meso-masa-1',
    name: 'Push Pull Legs - Push',
    biotipo: 'mesomorfo',
    objetivo: 'masa',
    duration: 45,
    level: 'intermedio',
    muscles: ['Pecho', 'Hombros', 'Tríceps'],
    exercises: [
      { name: 'Press de banca', sets: 4, reps: '6-8', rest: '90s' },
      { name: 'Press inclinado mancuernas', sets: 3, reps: '8-10', rest: '75s' },
      { name: 'Cruces en polea', sets: 3, reps: '12-15', rest: '60s' },
      { name: 'Press militar', sets: 3, reps: '8-10', rest: '75s' },
      { name: 'Elevaciones laterales', sets: 3, reps: '15-20', rest: '45s' },
      { name: 'Extensiones tríceps', sets: 3, reps: '12-15', rest: '60s' },
    ],
    tips: ['Mantén el ritmo alto', 'Respeta los descansos', 'Aumenta peso semana a semana'],
  },
  {
    id: 'meso-def-1',
    name: 'Circuito Metabólico',
    biotipo: 'mesomorfo',
    objetivo: 'definicion',
    duration: 35,
    level: 'intermedio',
    muscles: ['Todo el cuerpo'],
    exercises: [
      { name: 'Burpees', sets: 4, reps: '10', rest: '30s' },
      { name: 'Sentadilla con salto', sets: 4, reps: '15', rest: '30s' },
      { name: 'Flexiones', sets: 4, reps: '15', rest: '30s' },
      { name: 'Mountain climbers', sets: 4, reps: '20 c/lado', rest: '30s' },
      { name: 'Zancadas con salto', sets: 4, reps: '12 c/lado', rest: '30s' },
      { name: 'Plancha', sets: 4, reps: '45s', rest: '30s' },
    ],
    tips: ['Mínimo descanso entre ejercicios', 'Mantén intensidad alta', 'Ideal para cutting'],
  },
  {
    id: 'meso-rend-1',
    name: 'Explosividad Atlética',
    biotipo: 'mesomorfo',
    objetivo: 'rendimiento',
    duration: 50,
    level: 'avanzado',
    muscles: ['Piernas', 'Core', 'Cadena posterior'],
    exercises: [
      { name: 'Power clean', sets: 5, reps: '3', rest: '120s', tips: 'Técnica olímpica, comienza ligero' },
      { name: 'Box jumps', sets: 4, reps: '5', rest: '90s' },
      { name: 'Sentadilla con pausa', sets: 4, reps: '5', rest: '120s' },
      { name: 'Peso muerto sumo', sets: 4, reps: '5', rest: '120s' },
      { name: 'Sprint 20m', sets: 6, reps: '1', rest: '90s' },
      { name: 'Plancha con rotación', sets: 3, reps: '10 c/lado', rest: '60s' },
    ],
    tips: ['Enfócate en velocidad de ejecución', 'Calentamiento extenso obligatorio', 'Ideal para deportistas'],
  },

  // ENDOMORFOS - PÉRDIDA DE GRASA
  {
    id: 'endo-grasa-1',
    name: 'HIIT Total Body',
    biotipo: 'endomorfo',
    objetivo: 'perdida_grasa',
    duration: 30,
    level: 'principiante',
    muscles: ['Todo el cuerpo'],
    exercises: [
      { name: 'Jumping jacks', sets: 4, reps: '30s', rest: '15s' },
      { name: 'Sentadilla', sets: 4, reps: '30s', rest: '15s' },
      { name: 'Flexiones (rodillas si necesario)', sets: 4, reps: '30s', rest: '15s' },
      { name: 'Mountain climbers', sets: 4, reps: '30s', rest: '15s' },
      { name: 'Zancadas alternas', sets: 4, reps: '30s', rest: '15s' },
      { name: 'Plancha', sets: 4, reps: '30s', rest: '15s' },
      { name: 'Burpees modificados', sets: 4, reps: '30s', rest: '30s' },
    ],
    tips: ['Trabaja a tu ritmo', 'Hidratación constante', 'Progresa aumentando intensidad'],
  },
  {
    id: 'endo-grasa-2',
    name: 'Circuito Quema Grasa',
    biotipo: 'endomorfo',
    objetivo: 'perdida_grasa',
    duration: 40,
    level: 'intermedio',
    muscles: ['Todo el cuerpo'],
    exercises: [
      { name: 'Remo con kettlebell', sets: 4, reps: '12 c/lado', rest: '30s' },
      { name: 'Goblet squat', sets: 4, reps: '15', rest: '30s' },
      { name: 'Push press', sets: 4, reps: '12', rest: '30s' },
      { name: 'Swing con kettlebell', sets: 4, reps: '20', rest: '30s' },
      { name: 'Deadlift con kettlebell', sets: 4, reps: '15', rest: '30s' },
      { name: 'Turkish get-up', sets: 3, reps: '3 c/lado', rest: '60s' },
    ],
    tips: ['Kettlebell ideal para quemar grasa', 'Mantén core activado', 'Respira de forma controlada'],
  },
  {
    id: 'endo-ton-1',
    name: 'Tonificación Full Body',
    biotipo: 'endomorfo',
    objetivo: 'tonificacion',
    duration: 45,
    level: 'intermedio',
    muscles: ['Todo el cuerpo'],
    exercises: [
      { name: 'Sentadilla sumo', sets: 3, reps: '15', rest: '60s' },
      { name: 'Press de pecho con mancuernas', sets: 3, reps: '12', rest: '60s' },
      { name: 'Remo inclinado', sets: 3, reps: '12', rest: '60s' },
      { name: 'Peso muerto rumano', sets: 3, reps: '12', rest: '60s' },
      { name: 'Elevaciones laterales', sets: 3, reps: '15', rest: '45s' },
      { name: 'Hip thrust', sets: 3, reps: '15', rest: '60s' },
      { name: 'Plancha lateral', sets: 3, reps: '30s c/lado', rest: '30s' },
    ],
    tips: ['Rango completo de movimiento', 'Contracción controlada', 'Aumenta peso progresivamente'],
  },
  {
    id: 'endo-fuerza-1',
    name: 'Fuerza Compuesta + Cardio',
    biotipo: 'endomorfo',
    objetivo: 'fuerza',
    duration: 55,
    level: 'avanzado',
    muscles: ['Todo el cuerpo'],
    exercises: [
      { name: 'Sentadilla con barra', sets: 5, reps: '5', rest: '120s' },
      { name: 'Press de banca', sets: 5, reps: '5', rest: '120s' },
      { name: 'Peso muerto', sets: 5, reps: '5', rest: '120s' },
      { name: 'Remo con barra', sets: 4, reps: '6', rest: '90s' },
      { name: 'Cardio HIIT en bici', sets: 1, reps: '10min', rest: '-', tips: '30s sprint / 30s descanso' },
    ],
    tips: ['Fuerza primero, cardio después', 'Nutrición es clave', 'Duerme mínimo 7 horas'],
  },
];

export const getWorkoutsByBiotipo = (biotipo: Biotipo) => {
  return workouts.filter(w => w.biotipo === biotipo);
};

export const getWorkoutsByObjective = (objetivo: string) => {
  return workouts.filter(w => w.objetivo === objetivo);
};

export const getWorkoutById = (id: string) => {
  return workouts.find(w => w.id === id);
};
