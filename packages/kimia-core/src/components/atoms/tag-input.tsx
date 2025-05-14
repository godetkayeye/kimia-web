import React, { KeyboardEvent, useState, useEffect, FocusEvent } from 'react';
import cn from '@core/utils/class-names';
import { Text } from 'rizzui';
import { X } from "../../../../../../api/assets/vendor/lucide-react/lucide-react.index";

interface TagInputProps {
  label?: string;
  placeholder?: string;
  error?: string;
  tags: string[];
  setTags: (tags: string[]) => void;
  className?: string;
  initialTags?: string[];
}

export default function TagInput({
  label,
  placeholder = 'Ajouter un tag',
  error,
  tags,
  setTags,
  className,
  initialTags = [],
}: TagInputProps) {
  const [input, setInput] = useState('');

  useEffect(() => {
    if (initialTags.length > 0 && tags.length === 0) {
      setTags(initialTags);
    }
  }, [initialTags, tags.length, setTags]);

  const addTag = (value: string) => {
    const newTag = value.trim();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(input);
    } else if (e.key === ';') {
      e.preventDefault();
      addTag(input.replace(';', ''));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    if (input.trim()) {
      addTag(input);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.includes(';')) {
      addTag(value.replace(';', ''));
    } else {
      setInput(value);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className={className}>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-gray-900 dark:text-white">
          {label}
        </label>
      )}
      <div className={cn(
          'min-h-[42px] w-full rounded-md border px-3 py-2',
          'border-gray-300 bg-white dark:border-gray-200 dark:bg-gray-50',
          'focus-within:border-primary focus-within:ring-1 focus-within:ring-primary',
          'transition-all duration-200 ease-in-out',
          'hover:border-primary dark:hover:border-primary',
          error && 'border-red-500 focus-within:border-red-500 focus-within:ring-primary',
          'dark:error:border-primary dark:focus-within:border-primary dark:focus-within:ring-primary'
      )}>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm',
                'border border-muted bg-gray-100 dark:bg-gray-100',
                'text-gray-700 dark:text-gray-700',
                'transition-all duration-200 ease-in-out',
                'hover:bg-primary-200 dark:hover:bg-primary-200',
                'animate-popup',
                `[--popup-delay:${index * 100}ms]`
              )}
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className={cn(
                  'text-gray-500 hover:text-gray-700',
                  'transition-colors duration-200 ease-in-out',
                  'rounded-full hover:bg-gray-300/50',
                  'p-0.5'
                )}
              >
                <X className={cn(
                  'h-3.5 w-3.5',
                  'transition-transform duration-200 ease-in-out',
                  'hover:scale-110'
                )} />
              </button>
            </span>
          ))}
          <input
            type="text"
            value={input}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            placeholder={placeholder}
            className={cn(
              'flex-1 border-0 bg-transparent p-0',
              'focus:outline-none focus:ring-0',
              'placeholder:text-gray-500',
              'text-gray-900 dark:text-gray-900',
              'transition-colors duration-200 ease-in-out'
            )}
          />
        </div>
      </div>
      {error && (
        <Text className="mt-1 text-xs text-red-500 dark:text-red-400">{error}</Text>
      )}
    </div>
  );
}