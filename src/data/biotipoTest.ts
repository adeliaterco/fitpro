import { Biotipo } from '@/contexts/BiotipoContext';

export interface BiotipoQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    biotipo: Biotipo;
  }[];
}

export const biotipoQuestions: BiotipoQuestion[] = [
  {
    id: 1,
    question: '¿Cómo describirías tu estructura ósea?',
    options: [
      { text: 'Huesos finos, muñecas y tobillos delgados', biotipo: 'ectomorfo' },
      { text: 'Estructura media, proporcional', biotipo: 'mesomorfo' },
      { text: 'Huesos anchos, articulaciones grandes', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 2,
    question: '¿Cómo es tu metabolismo?',
    options: [
      { text: 'Muy rápido, como mucho y no engordo', biotipo: 'ectomorfo' },
      { text: 'Normal, mantengo mi peso fácilmente', biotipo: 'mesomorfo' },
      { text: 'Lento, subo de peso con facilidad', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 3,
    question: '¿Cómo se ve la forma general de tu cuerpo?',
    options: [
      { text: 'Delgado, lineal, hombros y caderas estrechos', biotipo: 'ectomorfo' },
      { text: 'Atlético, hombros anchos, cintura definida', biotipo: 'mesomorfo' },
      { text: 'Redondeado, tendencia a acumular grasa', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 4,
    question: '¿Dónde tiendes a acumular grasa principalmente?',
    options: [
      { text: 'Casi no acumulo grasa', biotipo: 'ectomorfo' },
      { text: 'De forma equilibrada, principalmente en abdomen', biotipo: 'mesomorfo' },
      { text: 'En abdomen, caderas y piernas fácilmente', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 5,
    question: '¿Qué tan fácil te resulta ganar músculo?',
    options: [
      { text: 'Muy difícil, cuesta mucho ver resultados', biotipo: 'ectomorfo' },
      { text: 'Relativamente fácil, veo cambios pronto', biotipo: 'mesomorfo' },
      { text: 'Puedo ganar fuerza, pero con mucha grasa también', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 6,
    question: '¿Cómo son tus hombros en comparación con tus caderas?',
    options: [
      { text: 'Ambos son estrechos, cuerpo rectangular', biotipo: 'ectomorfo' },
      { text: 'Hombros más anchos que caderas, forma de V', biotipo: 'mesomorfo' },
      { text: 'Caderas anchas, hombros pueden ser anchos o no', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 7,
    question: '¿Cómo son tus niveles de energía?',
    options: [
      { text: 'Alta energía pero me canso rápido, necesito comer seguido', biotipo: 'ectomorfo' },
      { text: 'Energía estable todo el día', biotipo: 'mesomorfo' },
      { text: 'Tendencia a cansancio, especialmente después de comer', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 8,
    question: '¿Cómo es tu apetito naturalmente?',
    options: [
      { text: 'Pequeño, a veces olvido comer', biotipo: 'ectomorfo' },
      { text: 'Moderado y regular', biotipo: 'mesomorfo' },
      { text: 'Grande, siempre tengo hambre', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 9,
    question: '¿Cómo responde tu cuerpo al entrenamiento de fuerza?',
    options: [
      { text: 'Gano fuerza pero poco volumen muscular', biotipo: 'ectomorfo' },
      { text: 'Gano músculo y fuerza proporcionalmente', biotipo: 'mesomorfo' },
      { text: 'Gano fuerza y tamaño, pero también grasa', biotipo: 'endomorfo' },
    ],
  },
  {
    id: 10,
    question: '¿Cómo describirías tus extremidades?',
    options: [
      { text: 'Brazos y piernas largos y delgados', biotipo: 'ectomorfo' },
      { text: 'Proporcionales, ni muy largos ni cortos', biotipo: 'mesomorfo' },
      { text: 'Brazos y piernas más cortos en proporción', biotipo: 'endomorfo' },
    ],
  },
];

export const biotipoResults = {
  ectomorfo: {
    title: 'Ectomorfo',
    emoji: '🏃',
    description: 'Cuerpo delgado, metabolismo rápido, dificultad para ganar peso y músculo.',
    characteristics: [
      'Estructura ósea delgada',
      'Metabolismo muy rápido',
      'Dificultad para ganar peso',
      'Hombros y caderas estrechos',
      'Extremidades largas',
      'Poca grasa corporal natural',
    ],
    recommendations: {
      training: [
        'Enfócate en ejercicios compuestos pesados',
        'Reduce el cardio (máximo 2 sesiones/semana)',
        'Entrena 3-4 días por semana',
        'Descansos largos entre series (2-3 min)',
        'Volumen moderado, intensidad alta',
      ],
      nutrition: [
        'Come en superávit calórico (+300-500 kcal)',
        'Proteína alta: 2g por kg de peso',
        'Carbohidratos altos, especialmente post-entreno',
        'Come cada 3 horas',
        'Shakes de calorías si cuesta comer sólido',
      ],
      tips: [
        'La paciencia es clave, los resultados toman tiempo',
        'Prioriza el sueño (8+ horas)',
        'Evita estrés excesivo',
        'Suplementa con creatina',
      ],
    },
  },
  mesomorfo: {
    title: 'Mesomorfo',
    emoji: '💪',
    description: 'Cuerpo atlético natural, gana músculo y pierde grasa con facilidad.',
    characteristics: [
      'Estructura ósea media',
      'Hombros anchos, cintura estrecha',
      'Gana músculo fácilmente',
      'Metabolismo eficiente',
      'Responde bien al entrenamiento',
      'Cuerpo naturalmente atlético',
    ],
    recommendations: {
      training: [
        'Puedes entrenar con más frecuencia (4-5 días)',
        'Varía entre fuerza e hipertrofia',
        'Incluye cardio para mantenerte definido',
        'Experimenta con diferentes técnicas',
        'Tu cuerpo se adapta rápido, varía estímulos',
      ],
      nutrition: [
        'Calorías de mantenimiento o ligero superávit',
        'Proteína: 1.8-2g por kg de peso',
        'Balance de macros según objetivo',
        'Puedes ser más flexible con la dieta',
        'Ajusta según respuesta del cuerpo',
      ],
      tips: [
        'No te confíes, mantén consistencia',
        'Evita sobreentrenamiento',
        'Aprovecha tu genética con disciplina',
        'Varía rutinas cada 6-8 semanas',
      ],
    },
  },
  endomorfo: {
    title: 'Endomorfo',
    emoji: '🔥',
    description: 'Cuerpo más ancho, metabolismo lento, facilidad para ganar peso.',
    characteristics: [
      'Estructura ósea grande',
      'Metabolismo más lento',
      'Facilidad para ganar peso',
      'Almacena grasa fácilmente',
      'Caderas más anchas',
      'Puede ganar fuerza fácilmente',
    ],
    recommendations: {
      training: [
        'Combina fuerza con cardio HIIT',
        'Entrena 4-6 días por semana',
        'Circuitos metabólicos son ideales',
        'Descansos cortos entre series (30-60s)',
        'Incluye cardio 3-4 veces por semana',
      ],
      nutrition: [
        'Come en déficit calórico moderado',
        'Proteína alta: 2-2.2g por kg',
        'Carbohidratos más bajos, prioriza complejos',
        'Evita carbos simples y procesados',
        'Timing de carbos alrededor del entreno',
      ],
      tips: [
        'La dieta es más importante que el entreno',
        'Sé paciente con la pérdida de grasa',
        'No te desanimes, puedes lograr grandes cambios',
        'Considera ayuno intermitente',
      ],
    },
  },
};

export const calculateBiotipo = (answers: (Biotipo | null)[]): Biotipo => {
  const counts: Record<string, number> = {
    ectomorfo: 0,
    mesomorfo: 0,
    endomorfo: 0,
  };

  answers.forEach(answer => {
    if (answer) {
      counts[answer]++;
    }
  });

  const maxCount = Math.max(counts.ectomorfo, counts.mesomorfo, counts.endomorfo);
  
  if (counts.ectomorfo === maxCount) return 'ectomorfo';
  if (counts.mesomorfo === maxCount) return 'mesomorfo';
  return 'endomorfo';
};
