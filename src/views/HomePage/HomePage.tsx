import { useEffect, useRef } from 'react';
import './HomePage.scss';

const HomePage = ({onHeaderPositionChange}) => {
    const h1Ref = useRef(null);

    useEffect(() => {
        const updateHeaderPosition = () => {
            if(h1Ref.current) {
                const rect = h1Ref.current.getBoundingClientRect();
                const bottomPosition = rect.bottom + window.scrollY;
                onHeaderPositionChange(bottomPosition + 35);
            }
        };
        updateHeaderPosition();
        window.addEventListener('resize', updateHeaderPosition);
        return () => { window.removeEventListener('resize', updateHeaderPosition)}        
    }, [onHeaderPositionChange]);

    return <div className='homepage-container'>
        <p ref={h1Ref} className='homepage-h1'>hello, i'm <span>Bartek</span>!</p>
        <p className='homepage-h2'>welcome to my website!</p>
    </div>
}

export default HomePage;