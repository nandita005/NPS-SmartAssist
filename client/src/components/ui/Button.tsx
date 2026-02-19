import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'lg', ...props }, ref) => {
        const variants = {
            primary: 'bg-primary text-white hover:bg-blue-800 focus:ring-blue-500',
            secondary: 'bg-accent text-white hover:bg-teal-600 focus:ring-teal-400',
            outline: 'border-2 border-primary text-primary hover:bg-blue-50 focus:ring-blue-500',
            ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-400',
            danger: 'bg-error text-white hover:bg-red-700 focus:ring-red-500',
            success: 'bg-success text-white hover:bg-green-700 focus:ring-green-500',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-4 py-2 text-base',
            lg: 'px-6 py-3 text-lg font-medium',
            xl: 'px-8 py-4 text-xl font-bold',
        };

        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-2xl transition-colors focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';
