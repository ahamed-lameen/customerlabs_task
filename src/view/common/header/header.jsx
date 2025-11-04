/**
 * 
 * header.jsx
 * @author - Lameen
 * @date - 21/04/2023
 **/
import './style.css'

function Header(props) {
    return ( 
        <header>
            <div className='header-title'>
                <i class="arrow-left-icon fa-solid fa-chevron-left"></i>{props.title}
            </div>
        </header>
    );
}

export default Header;