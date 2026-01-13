export interface ExerciseDetail {
  id: string;
  name: string;
  category: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  description: string;
  commonMistakes: string[];
  gifPlaceholder: string;
}

export const exerciseCategories = [
  { id: 'pecho', name: 'Pecho', count: 25, icon: '💪' },
  { id: 'espalda', name: 'Espalda', count: 30, icon: '🦾' },
  { id: 'hombros', name: 'Hombros', count: 25, icon: '🎯' },
  { id: 'biceps', name: 'Bíceps', count: 20, icon: '💪' },
  { id: 'triceps', name: 'Tríceps', count: 20, icon: '🔥' },
  { id: 'piernas', name: 'Piernas', count: 40, icon: '🦵' },
  { id: 'gluteos', name: 'Glúteos', count: 25, icon: '🍑' },
  { id: 'core', name: 'Core/Abdomen', count: 35, icon: '🎯' },
  { id: 'cardio', name: 'Cardio', count: 30, icon: '❤️' },
  { id: 'estiramientos', name: 'Estiramientos', count: 25, icon: '🧘' },
];

export const exercises: ExerciseDetail[] = [
  // PECHO
  {
    id: 'press-banca',
    name: 'Press de Banca',
    category: 'pecho',
    primaryMuscles: ['Pectoral mayor'],
    secondaryMuscles: ['Deltoides anterior', 'Tríceps'],
    description: 'Acostado en banco plano, agarra la barra a la anchura de los hombros. Baja la barra al pecho de forma controlada y empuja hacia arriba hasta extender los brazos.',
    commonMistakes: ['Arquear excesivamente la espalda', 'Rebotar la barra en el pecho', 'Agarre demasiado ancho o estrecho'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'press-inclinado',
    name: 'Press Inclinado con Mancuernas',
    category: 'pecho',
    primaryMuscles: ['Pectoral mayor (porción clavicular)'],
    secondaryMuscles: ['Deltoides anterior', 'Tríceps'],
    description: 'En banco inclinado a 30-45°, sostén las mancuernas a los lados del pecho. Empuja hacia arriba juntando ligeramente las mancuernas arriba.',
    commonMistakes: ['Inclinación excesiva del banco', 'No controlar la fase negativa', 'Codos muy abiertos'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'aperturas-mancuernas',
    name: 'Aperturas con Mancuernas',
    category: 'pecho',
    primaryMuscles: ['Pectoral mayor'],
    secondaryMuscles: ['Deltoides anterior'],
    description: 'Acostado en banco, brazos extendidos con mancuernas. Baja los brazos hacia los lados manteniendo codos ligeramente flexionados, como abrazando un árbol.',
    commonMistakes: ['Codos demasiado extendidos', 'Peso excesivo', 'Rango de movimiento incompleto'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'flexiones',
    name: 'Flexiones',
    category: 'pecho',
    primaryMuscles: ['Pectoral mayor'],
    secondaryMuscles: ['Tríceps', 'Deltoides anterior', 'Core'],
    description: 'Posición de plancha, manos a la anchura de los hombros. Baja el cuerpo manteniendo línea recta y empuja hacia arriba.',
    commonMistakes: ['Caderas muy altas o bajas', 'Codos muy abiertos', 'No llegar al rango completo'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'cruces-polea',
    name: 'Cruces en Polea',
    category: 'pecho',
    primaryMuscles: ['Pectoral mayor'],
    secondaryMuscles: ['Deltoides anterior'],
    description: 'De pie entre las poleas, agarra los mangos. Con codos ligeramente flexionados, junta las manos frente al pecho en arco controlado.',
    commonMistakes: ['Usar impulso del cuerpo', 'Codos muy flexionados', 'No mantener tensión constante'],
    gifPlaceholder: '/placeholder.svg',
  },

  // ESPALDA
  {
    id: 'dominadas',
    name: 'Dominadas',
    category: 'espalda',
    primaryMuscles: ['Dorsal ancho', 'Romboides'],
    secondaryMuscles: ['Bíceps', 'Trapecio'],
    description: 'Colgado de la barra, agarre más ancho que los hombros. Tira del cuerpo hacia arriba llevando el pecho hacia la barra.',
    commonMistakes: ['Usar momentum', 'No bajar completamente', 'Cuerpo muy inclinado'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'remo-barra',
    name: 'Remo con Barra',
    category: 'espalda',
    primaryMuscles: ['Dorsal ancho', 'Romboides', 'Trapecio'],
    secondaryMuscles: ['Bíceps', 'Erectores'],
    description: 'Inclinado a 45°, agarra la barra. Tira hacia el abdomen apretando los omóplatos, baja controlado.',
    commonMistakes: ['Espalda redondeada', 'Tirón con bíceps', 'Posición muy vertical'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'jalon-pecho',
    name: 'Jalón al Pecho',
    category: 'espalda',
    primaryMuscles: ['Dorsal ancho'],
    secondaryMuscles: ['Bíceps', 'Romboides'],
    description: 'Sentado en la máquina, agarra la barra ancha. Tira hacia el pecho sacando pecho y apretando espalda.',
    commonMistakes: ['Inclinarse demasiado atrás', 'Tirar con los brazos', 'Agarre muy estrecho'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'remo-mancuerna',
    name: 'Remo con Mancuerna',
    category: 'espalda',
    primaryMuscles: ['Dorsal ancho', 'Romboides'],
    secondaryMuscles: ['Bíceps', 'Core'],
    description: 'Rodilla y mano en banco, otro pie en el suelo. Tira la mancuerna hacia la cadera rotando ligeramente el torso.',
    commonMistakes: ['Rotar excesivamente', 'No estirar abajo', 'Codo muy abierto'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'face-pulls',
    name: 'Face Pulls',
    category: 'espalda',
    primaryMuscles: ['Trapecio', 'Deltoides posterior'],
    secondaryMuscles: ['Romboides', 'Manguito rotador'],
    description: 'Con cuerda en polea alta, tira hacia la cara separando las manos al final y rotando externamente.',
    commonMistakes: ['Codos muy bajos', 'No separar las manos', 'Peso excesivo'],
    gifPlaceholder: '/placeholder.svg',
  },

  // HOMBROS
  {
    id: 'press-militar',
    name: 'Press Militar',
    category: 'hombros',
    primaryMuscles: ['Deltoides anterior', 'Deltoides lateral'],
    secondaryMuscles: ['Tríceps', 'Trapecio'],
    description: 'De pie o sentado, barra a la altura de los hombros. Empuja hacia arriba hasta extender brazos completamente.',
    commonMistakes: ['Arquear la espalda', 'No bloquear arriba', 'Bajar muy poco'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'elevaciones-laterales',
    name: 'Elevaciones Laterales',
    category: 'hombros',
    primaryMuscles: ['Deltoides lateral'],
    secondaryMuscles: ['Trapecio'],
    description: 'De pie con mancuernas a los lados. Eleva los brazos hacia los lados hasta paralelo, codos ligeramente flexionados.',
    commonMistakes: ['Usar impulso', 'Subir muy alto', 'Peso excesivo'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'press-arnold',
    name: 'Press Arnold',
    category: 'hombros',
    primaryMuscles: ['Deltoides anterior', 'Deltoides lateral'],
    secondaryMuscles: ['Tríceps'],
    description: 'Sentado, mancuernas frente al pecho con palmas hacia ti. Rota mientras empujas hacia arriba terminando con palmas al frente.',
    commonMistakes: ['Rotación incompleta', 'No controlar el peso', 'Arquear espalda'],
    gifPlaceholder: '/placeholder.svg',
  },

  // BÍCEPS
  {
    id: 'curl-barra',
    name: 'Curl con Barra',
    category: 'biceps',
    primaryMuscles: ['Bíceps braquial'],
    secondaryMuscles: ['Braquial', 'Braquiorradial'],
    description: 'De pie, agarra la barra a la anchura de los hombros. Flexiona los codos llevando la barra hacia los hombros sin mover los codos.',
    commonMistakes: ['Balancear el cuerpo', 'Codos adelantados', 'No bajar completamente'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'curl-martillo',
    name: 'Curl Martillo',
    category: 'biceps',
    primaryMuscles: ['Braquial', 'Braquiorradial'],
    secondaryMuscles: ['Bíceps braquial'],
    description: 'De pie con mancuernas, palmas enfrentadas. Flexiona alternando o simultáneamente manteniendo palmas neutrales.',
    commonMistakes: ['Rotar las muñecas', 'Usar impulso', 'Codos muy adelantados'],
    gifPlaceholder: '/placeholder.svg',
  },

  // TRÍCEPS
  {
    id: 'extension-triceps',
    name: 'Extensión de Tríceps en Polea',
    category: 'triceps',
    primaryMuscles: ['Tríceps braquial'],
    secondaryMuscles: [],
    description: 'De pie frente a la polea, codos pegados al cuerpo. Extiende los brazos hacia abajo apretando tríceps al final.',
    commonMistakes: ['Codos despegados', 'Inclinarse hacia adelante', 'No extender completamente'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'fondos-paralelas',
    name: 'Fondos en Paralelas',
    category: 'triceps',
    primaryMuscles: ['Tríceps braquial', 'Pectoral'],
    secondaryMuscles: ['Deltoides anterior'],
    description: 'Suspendido entre paralelas, baja el cuerpo flexionando codos hasta 90° y empuja hacia arriba.',
    commonMistakes: ['Bajar demasiado', 'Cuerpo muy inclinado', 'Bloquear codos bruscamente'],
    gifPlaceholder: '/placeholder.svg',
  },

  // PIERNAS
  {
    id: 'sentadilla-barra',
    name: 'Sentadilla con Barra',
    category: 'piernas',
    primaryMuscles: ['Cuádriceps', 'Glúteos'],
    secondaryMuscles: ['Isquiotibiales', 'Core', 'Erectores'],
    description: 'Barra sobre trapecios, pies a la anchura de hombros. Baja controlado rompiendo paralelo, empuja a través de los talones.',
    commonMistakes: ['Rodillas hacia adentro', 'Talones despegados', 'Espalda redondeada'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'peso-muerto',
    name: 'Peso Muerto Convencional',
    category: 'piernas',
    primaryMuscles: ['Isquiotibiales', 'Glúteos', 'Erectores'],
    secondaryMuscles: ['Cuádriceps', 'Trapecio', 'Core'],
    description: 'Pies debajo de la barra, agarre mixto o doble prono. Levanta manteniendo la barra pegada al cuerpo, espalda neutral.',
    commonMistakes: ['Espalda redondeada', 'Barra lejos del cuerpo', 'Hiperextender arriba'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'peso-muerto-rumano',
    name: 'Peso Muerto Rumano',
    category: 'piernas',
    primaryMuscles: ['Isquiotibiales', 'Glúteos'],
    secondaryMuscles: ['Erectores', 'Core'],
    description: 'De pie con barra, baja llevando caderas hacia atrás manteniendo piernas casi rectas. Siente el estiramiento en isquios.',
    commonMistakes: ['Flexionar mucho las rodillas', 'Redondear espalda', 'No empujar caderas atrás'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'prensa-piernas',
    name: 'Prensa de Piernas',
    category: 'piernas',
    primaryMuscles: ['Cuádriceps', 'Glúteos'],
    secondaryMuscles: ['Isquiotibiales'],
    description: 'Sentado en la máquina, pies a la anchura de hombros. Baja controlado sin despegar glúteos y empuja.',
    commonMistakes: ['Despegar glúteos del asiento', 'Bloquear rodillas arriba', 'Pies muy altos o bajos'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'zancadas',
    name: 'Zancadas',
    category: 'piernas',
    primaryMuscles: ['Cuádriceps', 'Glúteos'],
    secondaryMuscles: ['Isquiotibiales', 'Core'],
    description: 'Da un paso largo hacia adelante, baja hasta que ambas rodillas formen 90°. Empuja y vuelve a posición inicial.',
    commonMistakes: ['Rodilla pasa la punta del pie', 'Paso muy corto', 'Torso inclinado'],
    gifPlaceholder: '/placeholder.svg',
  },

  // GLÚTEOS
  {
    id: 'hip-thrust',
    name: 'Hip Thrust',
    category: 'gluteos',
    primaryMuscles: ['Glúteo mayor'],
    secondaryMuscles: ['Isquiotibiales', 'Core'],
    description: 'Espalda alta apoyada en banco, barra sobre caderas. Empuja caderas hacia arriba apretando glúteos arriba.',
    commonMistakes: ['Hiperextender la espalda', 'No subir completamente', 'Pies muy cerca o lejos'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'patada-gluteo',
    name: 'Patada de Glúteo',
    category: 'gluteos',
    primaryMuscles: ['Glúteo mayor'],
    secondaryMuscles: ['Isquiotibiales'],
    description: 'En cuatro puntos, extiende una pierna hacia atrás y arriba manteniendo rodilla flexionada. Aprieta glúteo arriba.',
    commonMistakes: ['Arquear la espalda', 'Momentum excesivo', 'No contraer arriba'],
    gifPlaceholder: '/placeholder.svg',
  },

  // CORE
  {
    id: 'plancha',
    name: 'Plancha',
    category: 'core',
    primaryMuscles: ['Recto abdominal', 'Transverso'],
    secondaryMuscles: ['Oblicuos', 'Erectores'],
    description: 'Apoyado en antebrazos y puntas de pies, mantén cuerpo en línea recta activando core.',
    commonMistakes: ['Caderas muy altas o bajas', 'No activar glúteos', 'Aguantar respiración'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'crunch',
    name: 'Crunch Abdominal',
    category: 'core',
    primaryMuscles: ['Recto abdominal'],
    secondaryMuscles: ['Oblicuos'],
    description: 'Acostado, pies en el suelo, manos detrás de la cabeza. Eleva hombros del suelo contrayendo abdomen.',
    commonMistakes: ['Tirar del cuello', 'Subir demasiado', 'Impulso en lugar de contracción'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'russian-twist',
    name: 'Russian Twist',
    category: 'core',
    primaryMuscles: ['Oblicuos'],
    secondaryMuscles: ['Recto abdominal'],
    description: 'Sentado, inclinado hacia atrás, pies elevados. Rota el torso llevando peso o manos de lado a lado.',
    commonMistakes: ['Mover solo los brazos', 'Perder la posición', 'No controlar el movimiento'],
    gifPlaceholder: '/placeholder.svg',
  },

  // CARDIO
  {
    id: 'burpees',
    name: 'Burpees',
    category: 'cardio',
    primaryMuscles: ['Todo el cuerpo'],
    secondaryMuscles: ['Cardiovascular'],
    description: 'De pie, baja a sentadilla, manos al suelo, salta a plancha, flexión, salta a sentadilla, salta arriba.',
    commonMistakes: ['Saltarse pasos', 'Espalda curvada en plancha', 'Aterrizajes duros'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    category: 'cardio',
    primaryMuscles: ['Core', 'Flexores de cadera'],
    secondaryMuscles: ['Hombros', 'Cuádriceps'],
    description: 'En posición de plancha alta, alterna llevando rodillas hacia el pecho rápidamente.',
    commonMistakes: ['Caderas muy altas', 'No activar core', 'Movimiento muy lento'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    category: 'cardio',
    primaryMuscles: ['Cardiovascular'],
    secondaryMuscles: ['Deltoides', 'Pantorrillas'],
    description: 'De pie, salta separando piernas y llevando brazos arriba. Vuelve a posición inicial saltando.',
    commonMistakes: ['Brazos incompletos', 'Aterrizajes rígidos', 'Ritmo inconsistente'],
    gifPlaceholder: '/placeholder.svg',
  },

  // ESTIRAMIENTOS
  {
    id: 'estiramiento-cuadriceps',
    name: 'Estiramiento de Cuádriceps',
    category: 'estiramientos',
    primaryMuscles: ['Cuádriceps'],
    secondaryMuscles: ['Flexores de cadera'],
    description: 'De pie, lleva el talón hacia el glúteo agarrando el pie. Mantén rodillas juntas y cadera neutral.',
    commonMistakes: ['Rodilla hacia afuera', 'Inclinarse hacia adelante', 'Tiempo insuficiente'],
    gifPlaceholder: '/placeholder.svg',
  },
  {
    id: 'estiramiento-isquios',
    name: 'Estiramiento de Isquiotibiales',
    category: 'estiramientos',
    primaryMuscles: ['Isquiotibiales'],
    secondaryMuscles: ['Pantorrillas', 'Espalda baja'],
    description: 'Sentado, pierna extendida, inclínate hacia adelante desde la cadera alcanzando el pie.',
    commonMistakes: ['Redondear la espalda', 'Flexionar la rodilla', 'Forzar demasiado'],
    gifPlaceholder: '/placeholder.svg',
  },
];

export const getExercisesByCategory = (category: string) => {
  return exercises.filter(e => e.category === category);
};

export const getExerciseById = (id: string) => {
  return exercises.find(e => e.id === id);
};

export const searchExercises = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return exercises.filter(e => 
    e.name.toLowerCase().includes(lowerQuery) ||
    e.primaryMuscles.some(m => m.toLowerCase().includes(lowerQuery)) ||
    e.category.toLowerCase().includes(lowerQuery)
  );
};
