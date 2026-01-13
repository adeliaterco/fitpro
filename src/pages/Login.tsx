import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Por favor, ingresa tu email');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor, ingresa un email válido');
      return;
    }

    login(email.trim());
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Side - Branding */}
        <div className="lg:w-1/2 gradient-primary p-8 lg:p-16 flex flex-col justify-center items-center text-center lg:text-left lg:items-start">
          <div className="max-w-md">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center mb-8 mx-auto lg:mx-0">
              <Dumbbell className="w-10 h-10 text-primary-foreground" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-black text-primary-foreground mb-4">
              Fit Total Pro
            </h1>
            
            <p className="text-xl text-primary-foreground/90 mb-8">
              Tu guía completa de fitness, nutrición y recetas saludables
            </p>

            <div className="space-y-4 text-primary-foreground/80">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 flex-shrink-0" />
                <span>+100 plantillas de entrenamiento personalizadas</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 flex-shrink-0" />
                <span>150 recetas para Air Fryer</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 flex-shrink-0" />
                <span>90 viandas fit congeladas</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 flex-shrink-0" />
                <span>80 pasteles sin azúcar ni gluten</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="lg:w-1/2 p-8 lg:p-16 flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                ¡Bienvenido!
              </h2>
              <p className="text-muted-foreground">
                Ingresa tu email para acceder a todo el contenido
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    className="pl-12 h-14 text-base rounded-xl border-2 focus:border-primary focus:ring-primary"
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive animate-fade-in">{error}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 text-base font-semibold rounded-xl gradient-primary shadow-primary hover:opacity-90 transition-opacity gap-2"
              >
                Acceder ahora
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              Al acceder, aceptas nuestros términos y condiciones
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
