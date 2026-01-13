export interface Recipe {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  time: number; // minutes
  temperature: number; // celsius
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  instructions: string[];
  tips: string[];
}

export const airFryerCategories = [
  { id: 'proteinas', name: 'Proteínas', count: 40, icon: '🍗' },
  { id: 'vegetales', name: 'Papas y Vegetales', count: 35, icon: '🥔' },
  { id: 'snacks', name: 'Snacks Fitness', count: 30, icon: '🥜' },
  { id: 'desayunos', name: 'Desayunos', count: 20, icon: '🍳' },
  { id: 'postres', name: 'Postres Light', count: 15, icon: '🍎' },
  { id: 'completas', name: 'Comidas Completas', count: 10, icon: '🥗' },
];

export const airFryerRecipes: Recipe[] = [
  // PROTEÍNAS - POLLO
  {
    id: 'af-alitas-bbq',
    name: 'Alitas BBQ Crujientes',
    category: 'proteinas',
    subcategory: 'Pollo',
    time: 25,
    temperature: 200,
    calories: 280,
    protein: 24,
    carbs: 8,
    fat: 18,
    ingredients: ['500g alitas de pollo', '2 cdas salsa BBQ sin azúcar', '1 cdta paprika', '1/2 cdta ajo en polvo', 'Sal y pimienta'],
    instructions: ['Secar bien las alitas con papel', 'Mezclar especias y untar las alitas', 'Colocar en la air fryer sin amontonar', 'Cocinar 12 min, voltear, 10 min más', 'Pincelar con BBQ y dar 3 min más'],
    tips: ['Secarlas bien garantiza que queden crujientes', 'No sobrecargar la canasta'],
  },
  {
    id: 'af-pechuga-hierbas',
    name: 'Pechuga con Hierbas',
    category: 'proteinas',
    subcategory: 'Pollo',
    time: 18,
    temperature: 190,
    calories: 165,
    protein: 31,
    carbs: 1,
    fat: 4,
    ingredients: ['200g pechuga de pollo', 'Romero fresco', 'Tomillo', '1 diente de ajo', 'Aceite de oliva spray', 'Sal y pimienta'],
    instructions: ['Aplanar ligeramente la pechuga', 'Frotar con ajo y hierbas picadas', 'Rociar con aceite', 'Cocinar 9 min por lado'],
    tips: ['No cocinar de más para que no se seque', 'Dejar reposar 3 min antes de cortar'],
  },
  {
    id: 'af-nuggets-fit',
    name: 'Nuggets Fit Caseros',
    category: 'proteinas',
    subcategory: 'Pollo',
    time: 15,
    temperature: 200,
    calories: 195,
    protein: 28,
    carbs: 12,
    fat: 5,
    ingredients: ['300g pechuga en trozos', '1 huevo batido', '1/2 taza avena molida', '1 cdta paprika', 'Ajo en polvo', 'Sal'],
    instructions: ['Cortar pechuga en trozos', 'Pasar por huevo', 'Rebozar en avena con especias', 'Cocinar 12-15 min volteando a mitad'],
    tips: ['La avena queda más crujiente que el pan rallado tradicional'],
  },

  // PROTEÍNAS - CARNE
  {
    id: 'af-hamburguesa-fit',
    name: 'Hamburguesa Fit',
    category: 'proteinas',
    subcategory: 'Carne',
    time: 12,
    temperature: 190,
    calories: 220,
    protein: 26,
    carbs: 3,
    fat: 12,
    ingredients: ['150g carne molida magra', '1/4 cebolla picada', '1 diente ajo', 'Perejil', 'Sal y pimienta'],
    instructions: ['Mezclar todos los ingredientes', 'Formar hamburguesa de 2cm', 'Cocinar 6 min por lado'],
    tips: ['No presionar mientras se cocina', 'Punto medio: 6-7 min por lado'],
  },
  {
    id: 'af-albondigas',
    name: 'Albóndigas Jugosas',
    category: 'proteinas',
    subcategory: 'Carne',
    time: 15,
    temperature: 180,
    calories: 185,
    protein: 20,
    carbs: 8,
    fat: 9,
    ingredients: ['300g carne molida', '1 huevo', '3 cdas avena', 'Cebolla picada', 'Perejil', 'Especias'],
    instructions: ['Mezclar todo sin amasar de más', 'Formar bolas del tamaño de nuez', 'Cocinar 12-15 min agitando a mitad'],
    tips: ['No amasar mucho para que queden tiernas'],
  },

  // PROTEÍNAS - PESCADO
  {
    id: 'af-salmon-limón',
    name: 'Salmón al Limón',
    category: 'proteinas',
    subcategory: 'Pescado',
    time: 12,
    temperature: 180,
    calories: 280,
    protein: 25,
    carbs: 1,
    fat: 20,
    ingredients: ['200g filete de salmón', 'Jugo de 1/2 limón', 'Eneldo fresco', 'Aceite de oliva', 'Sal y pimienta'],
    instructions: ['Marinar salmón con limón 10 min', 'Colocar piel hacia abajo', 'Cocinar 10-12 min sin voltear'],
    tips: ['No voltear, la piel protege y queda crujiente'],
  },
  {
    id: 'af-camarones',
    name: 'Camarones al Ajillo',
    category: 'proteinas',
    subcategory: 'Pescado',
    time: 8,
    temperature: 200,
    calories: 145,
    protein: 24,
    carbs: 2,
    fat: 5,
    ingredients: ['250g camarones pelados', '3 dientes de ajo', 'Perejil', 'Limón', 'Aceite spray', 'Hojuelas de chile'],
    instructions: ['Mezclar camarones con ajo picado', 'Rociar aceite', 'Cocinar 6-8 min agitando a mitad'],
    tips: ['No sobrecocinar, quedan gomosos'],
  },

  // VEGETALES
  {
    id: 'af-papas-fritas',
    name: 'Papas Fritas Clásicas',
    category: 'vegetales',
    subcategory: 'Papas',
    time: 20,
    temperature: 200,
    calories: 130,
    protein: 2,
    carbs: 28,
    fat: 2,
    ingredients: ['2 papas medianas', 'Aceite spray', 'Sal', 'Paprika (opcional)'],
    instructions: ['Cortar en bastones uniformes', 'Remojar en agua 30 min, secar bien', 'Rociar aceite mínimo', 'Cocinar 18-20 min agitando cada 5 min'],
    tips: ['Remojarlas elimina almidón y las hace más crujientes'],
  },
  {
    id: 'af-brocoli-parmesano',
    name: 'Brócoli con Parmesano',
    category: 'vegetales',
    subcategory: 'Vegetales',
    time: 10,
    temperature: 190,
    calories: 85,
    protein: 6,
    carbs: 8,
    fat: 4,
    ingredients: ['300g brócoli en floretes', '2 cdas parmesano rallado', 'Ajo en polvo', 'Aceite spray', 'Sal'],
    instructions: ['Mezclar brócoli con aceite y ajo', 'Cocinar 8 min', 'Agregar parmesano, 2 min más'],
    tips: ['No sobrecocinar para mantener textura'],
  },
  {
    id: 'af-camote-chips',
    name: 'Chips de Camote',
    category: 'vegetales',
    subcategory: 'Papas',
    time: 15,
    temperature: 180,
    calories: 95,
    protein: 1,
    carbs: 22,
    fat: 1,
    ingredients: ['1 camote grande', 'Aceite spray', 'Canela', 'Sal'],
    instructions: ['Cortar en rodajas finas uniformes', 'Rociar aceite mínimo', 'Cocinar en una sola capa 12-15 min'],
    tips: ['Cortes uniformes = cocción pareja'],
  },

  // SNACKS FITNESS
  {
    id: 'af-garbanzos-crocantes',
    name: 'Garbanzos Crocantes',
    category: 'snacks',
    time: 15,
    temperature: 190,
    calories: 120,
    protein: 6,
    carbs: 18,
    fat: 3,
    ingredients: ['1 lata garbanzos escurridos', 'Paprika', 'Comino', 'Ajo en polvo', 'Aceite spray', 'Sal'],
    instructions: ['Secar muy bien los garbanzos', 'Mezclar con especias', 'Cocinar 12-15 min agitando'],
    tips: ['Deben estar muy secos para quedar crujientes'],
  },
  {
    id: 'af-kale-chips',
    name: 'Chips de Kale',
    category: 'snacks',
    time: 8,
    temperature: 160,
    calories: 45,
    protein: 3,
    carbs: 6,
    fat: 2,
    ingredients: ['200g kale sin tallos', 'Aceite spray', 'Levadura nutricional', 'Sal'],
    instructions: ['Lavar y secar completamente', 'Masajear con aceite', 'Cocinar 6-8 min vigilando'],
    tips: ['Se queman rápido, vigilar constantemente'],
  },

  // DESAYUNOS
  {
    id: 'af-huevo-molde',
    name: 'Huevo en Molde',
    category: 'desayunos',
    time: 10,
    temperature: 170,
    calories: 180,
    protein: 14,
    carbs: 2,
    fat: 13,
    ingredients: ['2 huevos', '30g jamón picado', 'Espinaca', 'Queso rallado', 'Sal y pimienta'],
    instructions: ['Engrasar molde de silicona', 'Agregar jamón y espinaca', 'Romper huevos encima', 'Cocinar 8-10 min'],
    tips: ['Moldes de silicona funcionan mejor'],
  },
  {
    id: 'af-tostada-aguacate',
    name: 'Tostada con Aguacate',
    category: 'desayunos',
    time: 5,
    temperature: 180,
    calories: 210,
    protein: 6,
    carbs: 22,
    fat: 12,
    ingredients: ['1 rebanada pan integral', '1/2 aguacate', 'Huevo pochado', 'Hojuelas de chile', 'Sal'],
    instructions: ['Tostar pan 3-4 min', 'Machacar aguacate encima', 'Coronar con huevo'],
    tips: ['El pan queda más crujiente que en tostadora normal'],
  },

  // POSTRES LIGHT
  {
    id: 'af-manzana-asada',
    name: 'Manzana Asada con Canela',
    category: 'postres',
    time: 15,
    temperature: 180,
    calories: 95,
    protein: 1,
    carbs: 24,
    fat: 1,
    ingredients: ['1 manzana', 'Canela', 'Stevia', 'Nueces picadas'],
    instructions: ['Cortar manzana en gajos', 'Espolvorear canela y stevia', 'Cocinar 12-15 min', 'Agregar nueces al servir'],
    tips: ['Las manzanas verdes quedan más firmes'],
  },
  {
    id: 'af-platano-chocolate',
    name: 'Plátano con Chocolate',
    category: 'postres',
    time: 8,
    temperature: 180,
    calories: 150,
    protein: 3,
    carbs: 32,
    fat: 3,
    ingredients: ['1 plátano maduro', '15g chocolate oscuro 70%', 'Canela', 'Coco rallado'],
    instructions: ['Cortar plátano a la mitad', 'Insertar trozos de chocolate', 'Cocinar 6-8 min'],
    tips: ['El plátano debe estar maduro pero firme'],
  },

  // COMIDAS COMPLETAS
  {
    id: 'af-bowl-teriyaki',
    name: 'Bowl de Pollo Teriyaki',
    category: 'completas',
    time: 20,
    temperature: 190,
    calories: 380,
    protein: 32,
    carbs: 42,
    fat: 8,
    ingredients: ['200g pechuga en cubos', '2 cdas salsa teriyaki', 'Brócoli', 'Arroz integral cocido', 'Semillas de sésamo'],
    instructions: ['Marinar pollo en teriyaki 15 min', 'Cocinar pollo 10 min', 'Agregar brócoli 5 min más', 'Servir sobre arroz'],
    tips: ['Preparar arroz con anticipación'],
  },
  {
    id: 'af-fajitas',
    name: 'Fajitas de Pollo',
    category: 'completas',
    time: 18,
    temperature: 200,
    calories: 320,
    protein: 28,
    carbs: 25,
    fat: 12,
    ingredients: ['200g pollo en tiras', '1 pimiento', '1/2 cebolla', 'Especias mexicanas', 'Tortillas integrales'],
    instructions: ['Mezclar pollo y vegetales con especias', 'Cocinar 15-18 min agitando', 'Servir en tortillas'],
    tips: ['Cortar todo del mismo tamaño'],
  },
];

export const getRecipesByCategory = (category: string) => {
  return airFryerRecipes.filter(r => r.category === category);
};

export const getRecipeById = (id: string) => {
  return airFryerRecipes.find(r => r.id === id);
};

export const searchRecipes = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return airFryerRecipes.filter(r => 
    r.name.toLowerCase().includes(lowerQuery) ||
    r.ingredients.some(i => i.toLowerCase().includes(lowerQuery)) ||
    r.category.toLowerCase().includes(lowerQuery)
  );
};
