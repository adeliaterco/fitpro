import React, { useState } from 'react';
import { Cake, ChevronRight, Clock, Flame, Search, BookOpen } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Input } from '@/components/ui/input';
import { pastelesCategories, pastelesRecipes, getPastelesByCategory, flourGuide, sweetenerGuide } from '@/data/pastelesRecipes';
import { cn } from '@/lib/utils';

const Pasteles: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState<'bases' | 'endulzantes' | null>(null);

  const filteredRecipes = selectedCategory && !['bases', 'endulzantes'].includes(selectedCategory)
    ? getPastelesByCategory(selectedCategory)
    : searchQuery
    ? pastelesRecipes.filter(r => 
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.ingredients.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const showRecipes = (selectedCategory && !['bases', 'endulzantes'].includes(selectedCategory)) || searchQuery;

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      <SectionHeader
        title="Pasteles Sin Azúcar + Sin Gluten"
        description="80 postres deliciosos y saludables"
        icon={Cake}
      />

      {/* Search */}
      <div className="relative mb-6 no-print">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Buscar receta..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (e.target.value) {
              setSelectedCategory(null);
              setShowGuide(null);
            }
          }}
          className="pl-12 h-12 rounded-xl"
        />
      </div>

      {showGuide === 'bases' ? (
        /* Flour Guide */
        <div className="animate-fade-in">
          <button
            onClick={() => setShowGuide(null)}
            className="text-primary hover:underline text-sm mb-6"
          >
            ← Volver a categorías
          </button>

          <h2 className="text-xl font-bold text-foreground mb-6">{flourGuide.title}</h2>
          
          <div className="space-y-6">
            {flourGuide.flours.map((flour, i) => (
              <div key={i} className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{flour.name}</h3>
                <p className="text-muted-foreground mb-4">{flour.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Propiedades</h4>
                    <ul className="space-y-1">
                      {flour.properties.map((prop, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary">•</span>
                          {prop}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Sustitución</h4>
                    <p className="text-sm text-muted-foreground">{flour.substitution}</p>
                    <h4 className="text-sm font-medium text-foreground mt-3 mb-2">Tip</h4>
                    <p className="text-sm text-muted-foreground">{flour.tips}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : showGuide === 'endulzantes' ? (
        /* Sweetener Guide */
        <div className="animate-fade-in">
          <button
            onClick={() => setShowGuide(null)}
            className="text-primary hover:underline text-sm mb-6"
          >
            ← Volver a categorías
          </button>

          <h2 className="text-xl font-bold text-foreground mb-6">{sweetenerGuide.title}</h2>
          
          <div className="space-y-6">
            {sweetenerGuide.sweeteners.map((sweet, i) => (
              <div key={i} className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{sweet.name}</h3>
                <p className="text-sm text-primary mb-4">{sweet.ratio}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-green-600 mb-2">✓ Ventajas</h4>
                    <ul className="space-y-1">
                      {sweet.pros.map((pro, j) => (
                        <li key={j} className="text-sm text-muted-foreground">{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-red-600 mb-2">✗ Desventajas</h4>
                    <ul className="space-y-1">
                      {sweet.cons.map((con, j) => (
                        <li key={j} className="text-sm text-muted-foreground">{con}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Mejor para</h4>
                    <p className="text-sm text-muted-foreground">{sweet.bestFor}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : !showRecipes ? (
        /* Categories Grid */
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {pastelesCategories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.id === 'bases') {
                  setShowGuide('bases');
                } else if (cat.id === 'endulzantes') {
                  setShowGuide('endulzantes');
                } else {
                  setSelectedCategory(cat.id);
                }
              }}
              className="p-5 bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all text-center group animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {['bases', 'endulzantes'].includes(cat.id) ? 'Guía' : `${cat.count} recetas`}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <>
          {/* Back Button */}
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
                {pastelesCategories.find(c => c.id === selectedCategory)?.name}
              </span>
            )}
          </div>

          {/* Recipes List */}
          <div className="space-y-4">
            {filteredRecipes.map((recipe, index) => (
              <div
                key={recipe.id}
                className="bg-card rounded-xl border border-border shadow-card overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <div 
                  className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => setExpandedRecipe(expandedRecipe === recipe.id ? null : recipe.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{recipe.name}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {recipe.time} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="w-4 h-4" />
                          {recipe.calories} kcal/porción
                        </span>
                        {recipe.temperature > 0 && (
                          <span>{recipe.temperature}°C</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FavoriteButton
                        item={{
                          id: recipe.id,
                          type: 'pastel',
                          title: recipe.name,
                          category: 'Pasteles',
                        }}
                      />
                      <ChevronRight className={cn(
                        'w-5 h-5 text-muted-foreground transition-transform',
                        expandedRecipe === recipe.id && 'rotate-90'
                      )} />
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedRecipe === recipe.id && (
                  <div className="border-t border-border p-4 bg-muted/30 animate-fade-in">
                    {/* Macros */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      <div className="text-center p-2 bg-background rounded-lg">
                        <p className="text-lg font-bold text-primary">{recipe.calories}</p>
                        <p className="text-xs text-muted-foreground">kcal</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded-lg">
                        <p className="text-lg font-bold text-foreground">{recipe.protein}g</p>
                        <p className="text-xs text-muted-foreground">Proteína</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded-lg">
                        <p className="text-lg font-bold text-foreground">{recipe.carbs}g</p>
                        <p className="text-xs text-muted-foreground">Carbos</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded-lg">
                        <p className="text-lg font-bold text-foreground">{recipe.fat}g</p>
                        <p className="text-xs text-muted-foreground">Grasa</p>
                      </div>
                    </div>

                    {/* Ingredients */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">Ingredientes</h4>
                      <ul className="space-y-1">
                        {recipe.ingredients.map((ing, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary">•</span>
                            {ing}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Instructions */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">Preparación</h4>
                      <ol className="space-y-2">
                        {recipe.instructions.map((step, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center flex-shrink-0">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Tips */}
                    {recipe.tips.length > 0 && (
                      <div className="p-3 bg-primary/5 rounded-lg">
                        <h4 className="text-sm font-medium text-primary mb-1">💡 Tips</h4>
                        <ul className="space-y-1">
                          {recipe.tips.map((tip, i) => (
                            <li key={i} className="text-sm text-muted-foreground">{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredRecipes.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No se encontraron recetas
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Pasteles;
