interface Props<T extends string> {
  label: string;
  name: string;
  value: T;
  onChange: (value: T) => void;
  options: Record<T, string>;
}

/** Opciones a la vista, para elegir entre dos o tres con un clic. */
export default function Choice<T extends string>({ label, name, value, onChange, options }: Props<T>) {
  return (
    <fieldset className="form-group choice">
      <legend className="form-label">{label}</legend>
      <div>
        {(Object.entries(options) as [T, string][]).map(([key, text]) => (
          <label key={key} className={key === value ? "active" : undefined}>
            <input type="radio" name={name} value={key} checked={key === value} onChange={() => onChange(key)} /> {text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
