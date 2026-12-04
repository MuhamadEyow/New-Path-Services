import { useId, type InputHTMLAttributes, type ReactNode } from "react";
export function Field({
  label,
  error,
  required,
  children,
  className = "",
}: {
  label: string;
  error?: string | undefined;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`field ${className}`}>
      <div className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" className="text-deep-orange">
            {" "}
            *
          </span>
        )}
      </div>
      {children}
      {error && (
        <span className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
export function SimpleField({
  label,
  value,
  onChange,
  error,
  wide = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string | undefined;
  wide?: boolean;
}) {
  const id = useId();
  return (
    <div className={`field ${wide ? "wide" : ""}`}>
      <label htmlFor={id}>
        {label}
        {props.required && (
          <span aria-hidden="true" className="text-deep-orange">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        {...props}
        id={id}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <span className="field-error" role="alert" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}
