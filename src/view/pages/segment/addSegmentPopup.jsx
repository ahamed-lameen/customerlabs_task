import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../common/header/header';
import TextField from '../../component/textField/textField';
import Button from '../../component/button/button';
import Dot from '../../component/dot/dot';
import SelectField from '../../component/selectField/selectField';
import { SCHEMA_OPTIONS } from '../../../utils/constants';
import './style.css';

function AddSegmentPopup({ setIsOpen, isOpen }) {
  const [segmentName, setSegmentName] = useState('');
  const [schemaList, setSchemaList] = useState([]);
  const [error, setError] = useState('');
  const idRef = useRef(0);
  const MAX_DROPDOWNS = 7;


  const getAvailableSchemas = () => {
    const used = schemaList.map(s => s.schema);
    return SCHEMA_OPTIONS.filter(opt => !used.includes(opt.value));
  };


const availableSchemas = getAvailableSchemas();
const found = availableSchemas.find(opt => opt.value !== 'Add schema to segment');
const initialMainValue = found ? found.value : '';

  const [mainValue, setMainValue] = useState(initialMainValue);

  // Add schema only if 'Add schema to segment' is selected
  const addSchema = () => {
    if (mainValue !== 'Add schema to segment') return;

    const available = getAvailableSchemas().filter(opt => opt.value !== 'Add schema to segment');
    if (available.length === 0) return;

    const newSchema = available[0];
    setSchemaList([...schemaList, { id: idRef.current++, schema: newSchema.value }]);

    const remaining = available.filter(opt => opt.value !== newSchema.value);
    setMainValue(remaining.length ? remaining[0].value : '');
  };

  const handleSchemaChange = (id, value) => {
    setSchemaList(schemaList.map(s => (s.id === id ? { ...s, schema: value } : s)));
  };

  const deleteSchema = (id) => {
    const updatedList = schemaList.filter(s => s.id !== id);
    setSchemaList(updatedList);

    const remaining = getAvailableSchemas().filter(opt => opt.value !== 'Add schema to segment');
    if (!remaining.find(opt => opt.value === mainValue) && remaining.length > 0) {
      setMainValue(remaining[0].value);
    }
  };


const handleSave = () => {
  let validationError = "";

  // Validate segment name
  if (!segmentName.trim()) {
    validationError = "Segment name is required";
  }
  else if (mainValue === "Add schema to segment") {
    validationError = "Please select a valid schema in the main dropdown";
  }
  else if (schemaList.some(val => val.schema === "Add schema to segment")) {
    validationError = "Please select a valid schema in the added dropdown";
  }

  if (validationError) {
    setError(validationError);
    return;
  }

  const finalSchemaList = [...schemaList];
  if (!schemaList.find(s => s.schema === mainValue)) {
    if (mainValue && mainValue !== "Add schema to segment") {
      finalSchemaList.push({ id: idRef.current++, schema: mainValue });
    }
  }

  const output = {
    segment_name: segmentName,
    scheme: finalSchemaList.map(s => ({
      [s.schema.toLowerCase().replace(/\s+/g, "_")]: s.schema
    }))
  };

  console.log("Final Output:", output);
  //WITH THAT OUTPUT VALUE WE CAN CALL API
  setError("");
  setIsOpen(false);
};

  const mainDropdownOptions = getAvailableSchemas();

  return (
    <div className="popup-box">
      <div className="box">
        <Header title="Saving Segment" />
        <div className="popup-content">
          <TextField
            placeholder="Name of the segment"
            label="Enter the Name of the Segment"
            handleChange={e => setSegmentName(e.target.value)}
            value={segmentName}
          />
          {error && <div className="error-text">{error}</div>}

          <div className="traits-container">
            <div className="dot-container"><Dot color="#59e57d" /></div>
            <label className="traits-label mr-15">- User Traits</label>
            <div className="dot-container"><Dot color="#da5081" /></div>
            <label className="traits-label">- Group Traits</label>
          </div>

          {schemaList.map(s => (
            <div key={s.id} className="row mb-10">
              <div className="cell-w20 dot-box"><Dot color="#eee" /></div>
              <div className="cell-1">
                <SelectField
                  options={[...getAvailableSchemas(), { label: s.schema, value: s.schema }]}
                  value={s.schema}
                  handleChange={e => handleSchemaChange(s.id, e.target.value)}
                />
              </div>
              <div className="cell-w50">
                <i className="trash-icon fa-solid fa-trash-can" onClick={() => deleteSchema(s.id)}></i>
              </div>
            </div>
          ))}

          
          {schemaList.length < MAX_DROPDOWNS && mainDropdownOptions.length > 0 && (
            <div className="row mb-10">
              <div className="cell-w20 dot-box"><Dot color="#eee" /></div>
              <div className="cell-1">
                <SelectField
                  options={mainDropdownOptions}
                  value={mainValue}
                  handleChange={e => setMainValue(e.target.value)}
                />
              </div>
              <div className="cell-w50"></div>
            </div>
          )}

          <Link
            className={`add-schema-link ${mainValue !== 'Add schema to segment' ? 'disabled' : ''}`}
            onClick={addSchema}
          >
            + Add new schema
          </Link>
        </div>

        <div className="popup-footer">
          <div className="row-fixed mr-15">
            <Button label="Save the Segment" isPrimary={true} handleClick={handleSave} />
          </div>
          <div className="row-fixed">
            <Button label="Cancel" handleClick={() => setIsOpen(!isOpen)} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddSegmentPopup;
