import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Dumbbell, 
  ClipboardList, 
  Calendar, 
  Zap, 
  Calculator, 
  ChartLine,
  Pill,
  ChevronRight,
  Play
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useBiotipo } from '@/contexts/BiotipoContext';
import { biotipoResults } from '@/data/biotipoTest';

const sections = [
  { 
    to: '/entrenamientos/biotipo', 
    icon: ClipboardList, 
    title: 'Test de Biotipo', 
    description: 'Descubre tu tipo de cuerpo y recibe recomendaciones personalizadas',
    color: 'from-orange-500 to-red-500',
  },
  { 
    to: '/entrenamientos/plantillas', 
    icon: Dumbbell, 
    title: '+100 Plantillas de Entrenamiento', 
    description: 'Rutinas organizadas por biotipo y objetivo',
    color: 'from-amber-500 to-orange-500',
  },
  { 
    to: '/entrenamientos/ejercicios', 
    icon: Play, 
    title: '275 Ejercicios con GIFs', 
    description: 'Biblioteca completa con demostraciones',
    color: 'from-yellow-500 to-amber-500',
  },
  { 
    to: '/entrenamientos/periodizacion', 
    icon: Calendar, 
    title: 'Periodización 12 Meses', 
    description: 'Programa anual completo estructurado',
    color: 'from-green-500 to-emerald-500',
  },
  { 
    to: '/entrenamientos/desafio', 
    icon: Zap, 
    title: 'Desafío 24 Días', 
    description: 'Protocolo intensivo para acelerar resultados',
    color: 'from-red-500 to-pink-500',
  },
  { 
    to: '/entrenamientos/suplementos', 
    icon: Pill, 
    title: 'Guía de Suplementación', 
    description: 'Todo sobre suplementos esenciales',
    color: 'from-purple-500 to-violet-500',
  },
  { 
    to: '/entrenamientos/macros', 
    icon: Calculator, 
    title: 'Calculadora de Macros', 
    description: 'Calcula tus necesidades calóricas',
    color: 'from-blue-500 to-cyan-500',
  },
  { 
    to: '/entrenamientos/progreso', 
    icon: ChartLine, 
    title: 'Tracker de Progreso', 
    description: 'Registra medidas y pesos levantados',
    color: 'from-teal-500 to-green-500',
  },
];

const Entrenamientos: React.FC = () => {
  const { biotipo } = useBiotipo();
  const biotipoInfo = biotipo ? biotipoResults[biotipo] : null;

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      <SectionHeader
        title="Entrenamientos"
        description="Tu guía completa de entrenamiento personalizado"
        icon={Dumbbell}
      />

      {/* Biotipo Status */}
      {biotipoInfo ? (
        <Link 
          to="/entrenamientos/biotipo"
          className="block mb-8 p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-4xl">{biotipoInfo.emoji}</div>
              <div>
                <p className="text-sm text-muted-foreground">Tu biotipo identificado</p>
                <h3 className="text-xl font-bold text-foreground">{biotipoInfo.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{biotipoInfo.description}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Link>
      ) : (
        <Link 
          to="/entrenamientos/biotipo"
          className="block mb-8 p-6 rounded-2xl gradient-primary shadow-primary hover:opacity-95 transition-all animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <ClipboardList className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary-foreground">
                  ¡Realiza el Test de Biotipo!
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  Personaliza tus entrenamientos según tu tipo de cuerpo
                </p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-primary-foreground" />
          </div>
        </Link>
      )}

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section, index) => (
          <Link
            key={section.to}
            to={section.to}
            className="group flex items-center gap-4 p-5 bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <section.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {section.title}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                {section.description}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Entrenamientos;
