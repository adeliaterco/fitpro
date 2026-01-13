import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, ChevronRight, ChevronLeft, Check, RotateCcw } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/button';
import { useBiotipo, Biotipo } from '@/contexts/BiotipoContext';
import { biotipoQuestions, biotipoResults, calculateBiotipo } from '@/data/biotipoTest';
import { cn } from '@/lib/utils';

const BiotipoTest: React.FC = () => {
  const { biotipo, setBiotipo, clearBiotipo } = useBiotipo();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(Biotipo | null)[]>(new Array(10).fill(null));
  const [showResult, setShowResult] = useState(!!biotipo);
  const navigate = useNavigate();

  const handleAnswer = (answer: Biotipo) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    if (currentQuestion < biotipoQuestions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      // Calculate and show result
      const result = calculateBiotipo(newAnswers);
      setBiotipo(result);
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRetake = () => {
    clearBiotipo();
    setAnswers(new Array(10).fill(null));
    setCurrentQuestion(0);
    setShowResult(false);
  };

  const progress = ((currentQuestion + 1) / biotipoQuestions.length) * 100;
  const question = biotipoQuestions[currentQuestion];
  const result = biotipo ? biotipoResults[biotipo] : null;

  if (showResult && result) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 print-content">
        <SectionHeader
          title="Tu Biotipo"
          description="Resultado del test personalizado"
          icon={ClipboardList}
        />

        <div className="max-w-2xl mx-auto">
          {/* Result Card */}
          <div className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-8 mb-8 animate-scale-in">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{result.emoji}</div>
              <h2 className="text-3xl font-bold text-foreground mb-2">{result.title}</h2>
              <p className="text-muted-foreground">{result.description}</p>
            </div>

            {/* Characteristics */}
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4">Características</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {result.characteristics.map((char, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {char}
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-xl">🏋️</span> Entrenamiento
                </h3>
                <ul className="space-y-2">
                  {result.recommendations.training.map((rec, i) => (
                    <li key={i} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30">
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-xl">🍎</span> Nutrición
                </h3>
                <ul className="space-y-2">
                  {result.recommendations.nutrition.map((rec, i) => (
                    <li key={i} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30">
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-xl">💡</span> Consejos
                </h3>
                <ul className="space-y-2">
                  {result.recommendations.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="outline" 
              onClick={handleRetake}
              className="flex-1 gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Repetir Test
            </Button>
            <Button 
              onClick={() => navigate('/entrenamientos/plantillas')}
              className="flex-1 gap-2 gradient-primary shadow-primary"
            >
              Ver Entrenamientos
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <SectionHeader
        title="Test de Biotipo"
        description="Responde 10 preguntas para identificar tu tipo de cuerpo"
        icon={ClipboardList}
        showPrint={false}
      />

      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Pregunta {currentQuestion + 1} de {biotipoQuestions.length}
            </span>
            <span className="text-sm font-medium text-primary">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full gradient-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-8 mb-6 animate-fade-in" key={currentQuestion}>
          <h2 className="text-xl font-semibold text-foreground mb-6">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.biotipo)}
                className={cn(
                  'w-full p-4 rounded-xl border-2 text-left transition-all duration-200',
                  answers[currentQuestion] === option.biotipo
                    ? 'border-primary bg-primary/10 text-foreground'
                    : 'border-border hover:border-primary/50 hover:bg-accent text-muted-foreground hover:text-foreground'
                )}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </Button>

          <div className="flex gap-1">
            {biotipoQuestions.map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  i === currentQuestion
                    ? 'w-6 bg-primary'
                    : answers[i]
                    ? 'bg-primary/50'
                    : 'bg-muted'
                )}
              />
            ))}
          </div>

          <div className="w-24" />
        </div>
      </div>
    </div>
  );
};

export default BiotipoTest;
