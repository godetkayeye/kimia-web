'use client';

import React, { useState, useRef, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Input, FieldError, ActionIcon } from 'rizzui';
import { PiPaintBrushBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';
import { useClickOutside } from '@core/ui/carbon-menu/popover/use-click-outside'

interface ColorPickerProps {
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  className?: string;
  placeholder?: string;
}

export default function ColorPicker({
  value = '#000000',
  onChange,
  error,
  className,
  placeholder = 'Sélectionnez une couleur',
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const popover = useRef<HTMLDivElement>(null);
  
  // Fermer le sélecteur de couleur quand on clique en dehors
  useClickOutside(() => setIsOpen(false), ["click", "touch"], popover.current);

  // Gérer le changement de couleur
  const handleColorChange = (color: string) => {
    onChange?.(color);
  };

  // Gérer le changement manuel de la valeur hexadécimale
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    // Vérifier si c'est une couleur hexadécimale valide
    if (/^#([0-9A-F]{3}){1,2}$/i.test(newValue) || newValue === '#' || newValue === '') {
      onChange?.(newValue.startsWith('#') ? newValue : `#${newValue}`);
    }
  };

  // S'assurer que la valeur commence toujours par #
  useEffect(() => {
    if (value && !value.startsWith('#') && onChange) {
      onChange(`#${value}`);
    }
  }, [value, onChange]);

  return (
    <div className={cn('relative', className)}>
      <div className="flex items-center gap-2">
        <Input
          value={value || ''}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="flex-1"
          prefix={
            <div 
              className="h-5 w-5 rounded-md border border-gray-200" 
              style={{ backgroundColor: value || '#FFFFFF' }}
            />
          }
        />
        <ActionIcon
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="flex-shrink-0"
        >
          <PiPaintBrushBold className="h-4 w-4" />
        </ActionIcon>
      </div>
      
      {error && <FieldError error={error} />}
      
      {isOpen && (
        <div 
          ref={popover}
          className="absolute right-0 top-full z-50 mt-2 rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
        >
          <HexColorPicker color={value} onChange={handleColorChange} />
          <div className="mt-2 grid grid-cols-5 gap-2">
            {['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', 
              '#00FFFF', '#000000', '#FFFFFF', '#FF9900', '#9900FF'].map((color) => (
              <div
                key={color}
                className="h-6 w-6 cursor-pointer rounded-md border border-gray-200"
                style={{ backgroundColor: color }}
                onClick={() => {
                  handleColorChange(color);
                  setIsOpen(false);
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
