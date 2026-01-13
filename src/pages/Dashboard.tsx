import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, UtensilsCrossed, Snowflake, Cake, ChevronRight, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useBiotipo } from '@/contexts/BiotipoContext';

const sections = [
  {
    to: '/entrenamientos',
    icon: Dumbbell,
    title: 'Entrenamientos',
    description: '+100 rutinas, test de biotipo, 275 ejercicios con GIFs',
    features: ['Test de biotipo', 'Periodización 12 meses', 'Desafío 24 días', 'Calculadora macros'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    to: '/air-fryer',
    icon: UtensilsCrossed,
    title: 'Air Fryer',
    description: '150 recetas saludables y deliciosas',
    features: ['Proteínas', 'Vegetales', 'Snacks fitness', 'Postres light'],
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    to: '/viandas',
    icon: Snowflake,
    title: 'Viandas Fit',
    description: '90 recetas para meal prep y congelar',
    features: ['Guía meal prep', 'Proteínas', 'Viandas completas', 'Plan semanal'],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    to: '/pasteles',
    icon: Cake,
    title: 'Pasteles Saludables',
    description: '80 postres sin azúcar ni gluten',
    features: ['Tortas', 'Cupcakes', 'Galletas', 'Postres fríos'],
    gradient: 'from-pink-500 to-rose-500',
  },
];

const Dashboard: React.FC = () => {
  const { email } = useAuth();
  const { biotipo } = useBiotipo();

  const firstName = email?.split('@')[0] || 'Usuario';

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      {/* Welcome Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium">Bienvenido de vuelta</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          ¡Hola, {firstName}! 👋
        </h1>
        <p className="text-muted-foreground mt-2">
          {biotipo 
            ? `Tu biotipo: ${biotipo.charAt(0).toUpperCase() + biotipo.slice(1)} • Explora contenido personalizado`
            : 'Descubre todo el contenido exclusivo de Fit Total Pro'}
        </p>
      </div>

      {/* Quick Action - Biotipo Test */}
      {!biotipo && (
        <Link 
          to="/entrenamientos/biotipo"
          className="block mb-8 p-6 rounded-2xl gradient-primary shadow-primary hover:opacity-95 transition-all duration-300 animate-fade-in"
          style={{ animationDelay: '0.1s' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary-foreground">
                  ¡Descubre tu biotipo!
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  Realiza el test para personalizar tus entrenamientos
                </p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-primary-foreground" />
          </div>
        </Link>
      )}

      {/* Main Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <Link
            key={section.to}
            to={section.to}
            className="group block p-6 bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 border border-border animate-fade-in"
            style={{ animationDelay: `${(index + 2) * 0.1}s` }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${section.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <section.icon className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {section.description}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>

            <div className="flex flex-wrap gap-2">
              {section.features.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full"
                >
                  {feature}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        {[
          { value: '+100', label: 'Rutinas' },
          { value: '275', label: 'Ejercicios' },
          { value: '150', label: 'Recetas Air Fryer' },
          { value: '170+', label: 'Recetas Totales' },
        ].map((stat) => (
          <div key={stat.label} className="text-center p-4 bg-card rounded-xl border border-border">
            <p className="text-2xl font-bold text-gradient">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
