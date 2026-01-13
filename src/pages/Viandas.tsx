import React, { useState } from 'react';
import { Snowflake, ChevronRight, Clock, Flame, Search, BookOpen } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Input } from '@/components/ui/input';
import { viandasCategories, viandasRecipes, getViandasByCategory, mealPrepGuide, weeklyPlan } from '@/data/viandasRecipes';
import { cn } from '@/lib/utils';

const Viandas: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const filteredRecipes = selectedCategory && selectedCategory !== 'guia'
    ? getViandasByCategory(selectedCategory)
    : searchQuery
    ? viandasRecipes.filter(r => 
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.ingredients.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const showRecipes = (selectedCategory && selectedCategory !== 'guia') || searchQuery;

  return (
    <div className="p-4 sm:p-6 lg:p-8 print-content">
      <SectionHeader
        title="Viandas Fit Congeladas"
        description="90 recetas para meal prep y congelar"
        icon={Snowflake}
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
              setShowGuide(false);
            }
          }}
          className="pl-12 h-12 rounded-xl"
        />
      </div>

      {showGuide ? (
        /* Meal Prep Guide */
        <div className="animate-fade-in">
          <button
            onClick={() => setShowGuide(false)}
            className="text-primary hover:underline text-sm mb-6"
          >
            ← Volver a categorías
          </button>

          <div className="space-y-8">
            {/* Guide Sections */}
            {mealPrepGuide.sections.map((section, i) => (
              <div key={i} className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.content.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Weekly Plan */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">{weeklyPlan.prepDay.title}</h3>
              <div className="space-y-2">
                {weeklyPlan.prepDay.schedule.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="text-sm font-mono text-primary w-12">{item.time}</span>
                    <span className="text-sm text-muted-foreground">{item.task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shopping List */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Lista de Compras Semanal</h3>
              <ul className="space-y-2">
                {weeklyPlan.shoppingList.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : !showRecipes ? (
        /* Categories Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {viandasCategories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.id === 'guia') {
                  setShowGuide(true);
                } else {
                  setSelectedCategory(cat.id);
                }
              }}
              className="p-6 bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all text-center group animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {cat.id === 'guia' ? 'Guía completa' : `${cat.count} recetas`}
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
                {viandasCategories.find(c => c.id === selectedCategory)?.name}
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
                          {recipe.time} min prep
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="w-4 h-4" />
                          {recipe.calories} kcal
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FavoriteButton
                        item={{
                          id: recipe.id,
                          type: 'vianda',
                          title: recipe.name,
                          category: 'Viandas',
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
                      <h4 className="text-sm font-medium text-foreground mb-2">Preparación y Almacenamiento</h4>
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

export default Viandas;
