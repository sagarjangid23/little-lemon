// Label, control and error message, linked together for screen readers.
function FormField({ label, name, error, as: Control = 'input', children, ...controlProps }) {
  const id = `booking-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className={`form-field form-field--${name}`}>
      <label htmlFor={id}>{label}</label>
      <Control
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...controlProps}
      >
        {children}
      </Control>
      {error && <p className="field-error" id={errorId}>{error}</p>}
    </div>
  );
}

export default FormField;
