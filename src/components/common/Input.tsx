import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full px-4 py-3 border-2 rounded-lg transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary/50',
          error ? 'border-danger focus:border-danger' : 'border-slate-300 focus:border-primary',
          'bg-white text-slate-900 placeholder-slate-400',
          className
        )}
        {...props}
      />
      {error && <p className="text-danger text-sm mt-1">{error}</p>}
      {helperText && !error && <p className="text-slate-500 text-sm mt-1">{helperText}</p>}
    </div>
  );
};
