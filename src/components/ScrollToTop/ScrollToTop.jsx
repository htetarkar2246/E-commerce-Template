import { useState, useEffect } from "react";
import "./ScrollToTop.css"

function ScrollToTop() {
    const [showScrollButton, setShowScrollButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            setShowScrollButton(scrollTop > 100); 
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
  return (
    <div>    
        {showScrollButton && (
        <button className="scroll-to-top-btn" onClick={handleScrollToTop}>
            <i className="fa-solid fa-arrow-up"></i>
        </button>
    )}</div>
  )
}

export default ScrollToTop