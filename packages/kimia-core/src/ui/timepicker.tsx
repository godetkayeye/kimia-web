import React from 'react';
import DatePicker from 'react-datepicker';
import { Input } from 'rizzui';
import cn from '@core/utils/class-names';
import 'react-datepicker/dist/react-datepicker.css';

export interface TimePickerProps {
  label?: React.ReactNode;
  error?: string;
  className?: string;
  placeholderText?: string;
  selected?: Date;
  onChange: (date: Date | null) => void;
  showTimeSelectOnly?: boolean;
  timeIntervals?: number;
  timeCaption?: string;
  dateFormat?: string;
  timeFormat?: string;
  clearable?: boolean;
}

export function TimePicker({
  label,
  error,
  className,
  placeholderText = 'Select time',
  selected,
  onChange,
  showTimeSelectOnly = true,
  timeIntervals = 30,
  timeCaption = 'Time',
  dateFormat = 'HH:mm',
  timeFormat = 'HH:mm',
  clearable = false,
  ...props
}: TimePickerProps) {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-gray-900">
          {label}
        </label>
      )}
      <div className="relative">
        <DatePicker
          selected={selected}
          onChange={onChange}
          showTimeSelect
          showTimeSelectOnly={showTimeSelectOnly}
          timeIntervals={timeIntervals}
          timeCaption={timeCaption}
          dateFormat={dateFormat}
          timeFormat={timeFormat}
          placeholderText={placeholderText}
          isClearable={clearable}
          className={cn(
            'h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500'
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}