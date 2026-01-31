interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  name?: string;
  required?: boolean;
  className?: string;
  error?: string;
  disabled?: boolean;
  as?: 'input' | 'textarea' | 'select';
  rows?: number;
  options?: { value: string; label: string }[];
}

export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  name,
  required = false,
  className = '',
  error,
  disabled = false,
  as = 'input',
  rows = 4,
  options = [],
}: InputProps) {
  const baseStyles = `
    w-full px-4 py-3 rounded-xl border-2 border-neutral-200
    focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20
    transition-all duration-200
    disabled:bg-neutral-100 disabled:cursor-not-allowed
    ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : ''}
    ${className}
  `;

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {as === 'textarea' ? (
        <textarea
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          rows={rows}
          className={baseStyles}
        />
      ) : as === 'select' ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={baseStyles}
        >
          <option value="">{placeholder || 'Pilih...'}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={baseStyles}
        />
      )}

      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
