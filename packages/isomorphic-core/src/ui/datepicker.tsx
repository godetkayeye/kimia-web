'use client';

import { useState } from "react";
import { Input, InputProps } from "rizzui";
import cn from "../utils/class-names";
import { PiCalendarBlank, PiCaretDownBold } from "react-icons/pi";
import ReactDatePicker, { type DatePickerProps as ReactDatePickerProps } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import 'dayjs/locale/fr'; // Import de la localisation française de dayjs

const calendarContainerClasses = {
  base: "[&.react-datepicker]:shadow-lg [&.react-datepicker]:border-gray-100 [&.react-datepicker]:rounded-md",
  monthContainer: {
    padding: "[&.react-datepicker>div]:pt-5 [&.react-datepicker>div]:pb-3",
  },
};

const prevNextButtonClasses = {
  base: "[&.react-datepicker>button]:items-baseline [&.react-datepicker>button]:top-7",
  border:
    "[&.react-datepicker>button]:border [&.react-datepicker>button]:border-solid [&.react-datepicker>button]:border-gray-300 [&.react-datepicker>button]:rounded-md",
  size: "[&.react-datepicker>button]:h-[22px] [&.react-datepicker>button]:w-[22px]",
  children: {
    position: "[&.react-datepicker>button>span]:top-0",
    border:
      "[&.react-datepicker>button>span]:before:border-t-[1.5px] [&.react-datepicker>button>span]:before:border-r-[1.5px] [&.react-datepicker>button>span]:before:border-gray-400",
    size: "[&.react-datepicker>button>span]:before:h-[7px] [&.react-datepicker>button>span]:before:w-[7px]",
  },
};

const timeOnlyClasses = {
  base: "[&.react-datepicker--time-only>div]:pr-0 [&.react-datepicker--time-only>div]:w-28",
};

const popperClasses = {
  base: "[&>svg]:!fill-white dark:[&>svg]:!fill-gray-100 [&>svg]:!stroke-gray-300 dark:[&>svg]:!stroke-muted dark:[&>svg]:!text-muted",
};

export type DatePickerProps = Omit<ReactDatePickerProps, 'onChange'> & {
  label?: string;
  error?: string;
  inputProps?: InputProps;
  onChange?: (date: Date | null) => void;
};

export function DatePicker({
  label,
  error,
  inputProps,
  onChange,
  customInput,
  onCalendarOpen,
  onCalendarClose,
  popperClassName,
  calendarClassName,
  dateFormat = "dd/MM/yyyy",
  showPopperArrow = false,
  //locale = fr,
  ...props
}: DatePickerProps) {
  const [isCalenderOpen, setIsCalenderOpen] = useState(false);
  
  const handleCalenderOpen = () => setIsCalenderOpen(true);
  const handleCalenderClose = () => setIsCalenderOpen(false);
  
  const handleChange = (date: Date | null) => {
    onChange?.(date);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1.5 text-sm font-medium text-gray-900">
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex [&_.react-datepicker-wrapper]:flex [&_.react-datepicker-wrapper]:w-full",
          props?.className
        )}
      >
        <ReactDatePicker
          //locale={locale}
          onChange={handleChange}
          customInput={
            customInput || (
              <Input
                prefix={<PiCalendarBlank className="h-5 w-5 text-gray-500" />}
                suffix={
                  <PiCaretDownBold
                    className={cn("h-4 w-4 text-gray-500 transition", 
                      isCalenderOpen && "rotate-180"
                    )}
                  />
                }
                error={error}
                {...inputProps}
              />
            )
          }
          onCalendarOpen={onCalendarOpen || handleCalenderOpen}
          onCalendarClose={onCalendarClose || handleCalenderClose}
          calendarClassName={cn(
            "border-gray-100 bg-gray-0 dark:bg-gray-100 [&_.react-datepicker__header]:bg-gray-50 dark:[&_.react-datepicker__header]:bg-gray-200",
            "[&_.react-datepicker__day--selected]:bg-primary [&_.react-datepicker__day--selected]:hover:bg-primary",
            "[&_.react-datepicker__day--keyboard-selected]:bg-primary-lighter [&_.react-datepicker__day--keyboard-selected]:hover:bg-primary-lighter",
            "[&_.react-datepicker__day]:hover:bg-gray-100 dark:[&_.react-datepicker__day]:hover:bg-gray-200",
            "[&_.react-datepicker__day--disabled]:text-gray-400 [&_.react-datepicker__day--disabled]:hover:bg-transparent",
            calendarClassName
          )}
          popperClassName={cn("!z-[1000]", popperClassName)}
          dateFormat={dateFormat}
          showPopperArrow={showPopperArrow}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
