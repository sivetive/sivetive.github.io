import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";

import {FaHome} from 'react-icons/fa';

import './Navbar.scss';
import { IconContext } from "react-icons/lib";

const Navbar = () => {
    const location = useLocation();
    const [isHomePage, setIsHomePage] = useState(true);
    const [componentTop, setComponentTop] = useState(0);
    
    useEffect(() => {
        if(location.pathname === '/') {
            const titleH2 = document.querySelector('.homepage-h2');
            if(titleH2) {
                const rect = titleH2.getBoundingClientRect();
                setComponentTop(rect.bottom + window.scrollY);
                setIsHomePage(true);
                return;
            }
        }
        setIsHomePage(false);
    }, []);

    return <nav className="navbar-container" style={{
        top: `${componentTop}px`,
    }}>
        <IconContext.Provider value={{className: 'navbar-icon', size: '48'}}>
            <NavLink to='/' end className='navbar-navlink'>
                    <FaHome /><p>Home</p>
            </NavLink>
            <NavLink to='/' end className='navbar-navlink'>
                    <FaHome /><p>Home</p>
            </NavLink>
        </IconContext.Provider>
        
    </nav>
}

export default Navbar;