import { NavLink } from "react-router";

import {FaHome} from 'react-icons/fa';
import {GrWorkshop} from 'react-icons/gr';

import './Navbar.scss';
import { IconContext } from "react-icons/lib";
import { useEffect, useState } from "react";

const Navbar = ({isHomePage, topPosition}) => {    
    const [isNavbarLoaded, setIsNavbarLoaded] = useState(false);
    
    useEffect(() => {
        setTimeout(() => {
            setIsNavbarLoaded(true);
        }, 250);
    })

    return <nav
        className={`${isHomePage ? 'navbar-container' : 'navbar-container-topside'} ${!isNavbarLoaded ? 'no-transition' : ''}`} 
        style={
        isHomePage ? {top: `${topPosition}px`} : {}}>
        <IconContext.Provider value={{className: 'navbar-icon', size: '36'}}>
            <NavLink to='/' end className='navbar-navlink'>
                    <FaHome /><p>Home</p>
            </NavLink>
            <NavLink to='/experience' end className='navbar-navlink'>
                    <GrWorkshop /><p>Experience</p>
            </NavLink>
        </IconContext.Provider>
    </nav>
}

export default Navbar;