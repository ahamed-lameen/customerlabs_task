/**
* 
* dot.jsx
* @author - Lameen
* @date - 21/04/2023
**/

import './style.css'

function Dot(props) {
    return ( 
        <div className='dot' style={{backgroundColor: props.color}}></div>
    );
}

export default Dot;