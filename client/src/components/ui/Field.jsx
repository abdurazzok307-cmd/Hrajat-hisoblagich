import { forwardRef, useId } from 'react';

/** Label, ikonka, xato matni va yordamchi matnli input. Accessibility atributlari avtomatik. */
const Field = forwardRef(function Field(
  { label, error, hint, icon: Icon, trailing, className = '', inputClassName = '', as = 'input', ...props },
  ref,
) {
  const id = useId();
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  const Component = as;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <div className="group relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted transition-colors duration-300 group-focus-within:text-brand-2"
            aria-hidden="true"
          />
        )}
        <Component
          ref={ref}
          id={id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`input ${Icon ? 'pl-11' : ''} ${trailing ? 'pr-12' : ''} ${inputClassName}`}
          {...props}
        />
        {trailing && <div className="absolute inset-y-0 right-0 flex items-center">{trailing}</div>}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-expense-fg" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Field;
