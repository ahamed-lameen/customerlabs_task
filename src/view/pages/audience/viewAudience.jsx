/**
* 
* viewAudience.jsx
* @author - Lameen
* @date - 21/04/2023
**/
import { useState } from 'react';
import Button from '../../component/button/button';
import AddSegmentPopup from '../segment/addSegmentPopup';
import './style.css'

function ViewAudience() {
    const [isOpen, setIsOpen] = useState(false);

    const togglePopup = () => {
        setIsOpen(!isOpen);
    }

    return ( 
        <div className='layout-box'>
            <Button isPrimary={true}  label='Save segment' handleClick={() => togglePopup()} />
            {isOpen && <AddSegmentPopup isOpen={isOpen} setIsOpen={setIsOpen} />}
        </div>
    );
}

export default ViewAudience;