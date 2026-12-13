import { cn } from "@/lib/format";

/** Label + control + inline error, shared by the enquiry and checkout forms. */
export function FormField({
  id,
  label,
  error,
  required,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  /** Adds a visual asterisk after the label. */
  required?: boolean;
  /** Spans both columns of the form grid. */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <label htmlFor={id} className="eyebrow block text-[0.66rem] text-wine/70">
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-[#c0264a]">
          {error}
        </p>
      )}
    </div>
  );
}

/** ARIA props that link a control to its FormField error. */
export const errorProps = (id: string, error?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-err` : undefined,
});
