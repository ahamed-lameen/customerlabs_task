/**
* 
* textField.jsx
* @author - Lameen
* @date - 21/04/2023
**/
import './style.css'

function TextField(props) {
    return ( 
        <div className='field-set'>
            <div className='label'>{props.label}</div>
            <input type={props.type} className='text-field' placeholder={props.placeholder} onChange={props.handleChange} value={props.initialValue} />
            {/* <p className='field-error'>{props.error}</p> */}
        </div>
    );
}

export default TextField;