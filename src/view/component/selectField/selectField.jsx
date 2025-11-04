import './style.css';

function SelectField({ options, value, handleChange }) {
  return (
    <select className='drop-down' value={value} onChange={handleChange}>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export default SelectField;
