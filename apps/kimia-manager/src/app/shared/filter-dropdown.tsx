'use client';

import { useState } from 'react';
import {Button, Popover} from 'rizzui';
import { PiCaretDownBold, PiCheckBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';

interface Option {
  label: string;
  value: string;
}

interface FilterDropdownProps {
  title: string;
  options: Option[];
  onChange: (value: string | undefined) => void;
  className?: string;
}

export default function FilterDropdown({
  title,
  options,
  onChange,
  className,
}: FilterDropdownProps) {
  const [selected, setSelected] = useState<string | undefined>(undefined);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: string) => {
    if (selected === value) {
      setSelected(undefined);
      onChange(undefined);
    } else {
      setSelected(value);
      onChange(value);
    }
    setIsOpen(false);
  };

  return (
    <Popover
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      content={
        <div className="w-48 px-2 py-2">
          {options.map((option) => (
            <Button
              key={option.value}
              variant="text"
              onClick={() => handleSelect(option.value)}
              className={cn(
                'flex w-full items-center justify-between px-2 py-1.5 text-sm',
                selected === option.value
                  ? 'bg-gray-100 font-medium'
                  : 'font-normal'
              )}
            >
              {option.label}
              {selected === option.value && (
                <PiCheckBold className="h-4 w-4 text-primary" />
              )}
            </Button>
          ))}
        </div>
      }
      shadow="sm"
      placement="bottom-start"
      className={className}
    >
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1"
        size="sm"
      >
        {title}
        {selected && (
          <span className="ms-1 inline-flex items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-medium text-white">
            1
          </span>
        )}
        <PiCaretDownBold className="h-3 w-3" />
      </Button>
    </Popover>
  );
}