'use client';

import { useState } from 'react';

interface Modifier {
  name: string;
  options: string[];
  default?: string;
}

interface ModifiersSelectorProps {
  modifiers: Modifier[];
}

export default function ModifiersSelector({ modifiers }: ModifiersSelectorProps) {
  const [selectedModifiers, setSelectedModifiers] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    modifiers.forEach((modifier) => {
      initial[modifier.name] = modifier.default || modifier.options[0];
    });
    return initial;
  });

  const handleModifierChange = (modifierName: string, option: string) => {
    // Don't allow changes to Spice Level and Protein Type - they're display only
    if (modifierName === 'Spice Level' || modifierName === 'Protein Type') {
      return;
    }
    setSelectedModifiers((prev) => ({
      ...prev,
      [modifierName]: option,
    }));
  };

  const getSpiceLevelColors = (option: string) => {
    switch (option.toLowerCase()) {
      case 'mild':
        return 'bg-green-100 text-green-800 border-green-400';
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-400';
      case 'hot':
        return 'bg-red-200 text-red-900 border-red-400';
      default:
        return 'bg-white text-neutral-800 border-neutral-500';
    }
  };

  const getProteinTypeColors = (option: string) => {
    switch (option.toLowerCase()) {
      case 'chicken':
        return 'bg-amber-100 text-amber-900 border-amber-400';
      case 'lamb':
        return 'bg-rose-200 text-rose-900 border-rose-400';
      default:
        return 'bg-white text-neutral-800 border-neutral-500';
    }
  };

  if (!modifiers || modifiers.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-amber-50/90 via-orange-50/80 to-red-50/90 p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-md border border-primary/25 animate-fadeInUp">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-4 sm:mb-6">
        Customize Your Order
      </h2>
      <div className="space-y-4 sm:space-y-5">
        {modifiers.map((modifier, index) => {
          const isSpiceLevel = modifier.name === 'Spice Level';
          const isProteinType = modifier.name === 'Protein Type';
          const isDisplayOnly = isSpiceLevel || isProteinType;

          return (
            <fieldset key={index} className="space-y-2 sm:space-y-3 border-0 p-0 m-0">
              <legend className="block text-sm sm:text-base font-semibold text-neutral-800 mb-2">
                {modifier.name}
                {isDisplayOnly && (
                  <span className="ml-2 text-xs text-neutral-600 font-normal">(Available options)</span>
                )}
              </legend>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {modifier.options.map((option) => {
                  const isSelected = !isDisplayOnly && selectedModifiers[modifier.name] === option;

                  if (isDisplayOnly) {
                    const displayColors = isSpiceLevel
                      ? getSpiceLevelColors(option)
                      : getProteinTypeColors(option);

                    return (
                      <span
                        key={option}
                        className={`px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-base font-semibold rounded-lg border-2 ${displayColors}`}
                      >
                        {option}
                      </span>
                    );
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleModifierChange(modifier.name, option)}
                      className={`px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-base font-semibold rounded-lg border-2 transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-white border-primary-dark shadow-md scale-105'
                          : 'bg-white text-neutral-800 border-neutral-600 hover:border-primary-dark hover:bg-primary/5'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>
      {Object.keys(selectedModifiers).some(key => key !== 'Spice Level' && key !== 'Protein Type') && (
        <div aria-live="polite" aria-atomic="true" className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-primary/25 space-y-1">
          <p className="text-xs sm:text-sm text-neutral-800 font-medium">
            Your selections: {Object.entries(selectedModifiers)
              .filter(([key]) => key !== 'Spice Level' && key !== 'Protein Type')
              .map(([, value]) => value)
              .join(', ')}
          </p>
          <p className="text-xs text-neutral-700 italic">
            Preview only — please confirm your final options during checkout on our online ordering portal.
          </p>
        </div>
      )}
    </div>
  );
}

