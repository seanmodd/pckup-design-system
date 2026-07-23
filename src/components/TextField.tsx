import { useId, type InputHTMLAttributes } from "react";

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id?: string;
  label: string;
  helpText?: string;
  error?: string;
}

export function TextField({
  id,
  label,
  helpText,
  error,
  required,
  className,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={["pckup-field", className].filter(Boolean).join(" ")}>
      <label className="pckup-field__label" htmlFor={inputId}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {helpText ? (
        <span className="pckup-field__help" id={helpId}>
          {helpText}
        </span>
      ) : null}
      <input
        {...props}
        id={inputId}
        required={required}
        className="pckup-field__input"
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
      />
      {error ? (
        <span className="pckup-field__error" id={errorId}>
          <span aria-hidden="true">!</span> {error}
        </span>
      ) : null}
    </div>
  );
}
