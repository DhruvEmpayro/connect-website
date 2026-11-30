import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id || props.name;

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-navy">
      <span>{label}</span>
      <input
        id={inputId}
        className={cn(
          "focus-ring h-11 rounded-xl border border-border bg-white px-3.5 text-sm text-text outline-none transition",
          "placeholder:text-muted/70 hover:border-primary/30 focus:border-primary",
          error && "border-red-400 focus:border-red-500",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="text-xs font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function Textarea({
  label,
  error,
  className,
  id,
  ...props
}: TextareaProps) {
  const inputId = id || props.name;

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-navy">
      <span>{label}</span>
      <textarea
        id={inputId}
        className={cn(
          "focus-ring min-h-32 rounded-xl border border-border bg-white px-3.5 py-3 text-sm text-text outline-none transition",
          "placeholder:text-muted/70 hover:border-primary/30 focus:border-primary",
          error && "border-red-400 focus:border-red-500",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="text-xs font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: { label: string; value: string }[];
};

export function Select({
  label,
  error,
  options,
  className,
  id,
  ...props
}: SelectProps) {
  const inputId = id || props.name;

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-navy">
      <span>{label}</span>
      <select
        id={inputId}
        className={cn(
          "focus-ring h-11 rounded-xl border border-border bg-white px-3.5 text-sm text-text outline-none transition",
          "hover:border-primary/30 focus:border-primary",
          error && "border-red-400 focus:border-red-500",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <span id={`${inputId}-error`} className="text-xs font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}
