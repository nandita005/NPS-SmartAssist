import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, id, ...props }, ref) => {
        const inputId = id || React.useId();

        return (
            <div className="flex flex-col gap-2">
                {label && (
                    <label htmlFor={inputId} className="text-lg font-medium text-gray-800">
                        {label}
                    </label>
                )}
                <input
                    id={inputId}
                    ref={ref}
                    className={cn(
                        'flex h-14 w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-3 text-lg ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50',
                        error && 'border-error focus-visible:ring-error/50 focus-visible:border-error',
                        className
                    )}
                    {...props}
                />
                {helperText && !error && (
                    <p className="text-sm text-gray-500">{helperText}</p>
                )}
                {error && (
                    <p className="text-sm font-medium text-error flex items-center gap-1">{error}</p>
                )}
            </div>
        );
    }
);
Input.displayName = 'Input';
