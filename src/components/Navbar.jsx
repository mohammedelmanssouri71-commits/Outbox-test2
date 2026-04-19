import { ArrowUpRight, Moon, Sun, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar({ theme, onThemeToggle }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["about", "services", "coaches", "events", "contact"];
            let current = "";
            const scrollPos = window.scrollY + 100; // Offset given header height

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
                        current = section;
                    }
                }
            }
            setActiveSection(current);
        };
        window.addEventListener("scroll", handleScroll);
        // Call quickly to set initial state
        setTimeout(handleScroll, 100);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="navbar">
            <h1 className="navbar-title">Horizon Courts</h1>

            <button 
                className="navbar-menu-toggle" 
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <nav className={`navbar-nav ${isMenuOpen ? 'open' : ''}`}>
                <a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} onClick={closeMenu}>
                    About Us
                </a>

                <a href="#services" className={`nav-link ${activeSection === 'services' ? 'active' : ''}`} onClick={closeMenu}>
                    Services
                </a>

                <a href="#coaches" className={`nav-link ${activeSection === 'coaches' ? 'active' : ''}`} onClick={closeMenu}>
                    Coaches
                </a>

                <a href="#events" className={`nav-link ${activeSection === 'events' ? 'active' : ''}`} onClick={closeMenu}>
                    Events
                </a>

                <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={closeMenu}>
                    Contact
                </a>
                
                <div className="navbar-actions">
                    <button type="button" className="navbar-theme-button" onClick={() => { onThemeToggle(); closeMenu(); }}>
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />} {theme === "dark" ? "Light" : "Dark"}
                    </button>

                    <button className="navbar-button" onClick={closeMenu}>
                        Book Now <ArrowUpRight size={18} />
                    </button>
                </div>
            </nav>
            
            <div className="navbar-actions-desktop">
                <button type="button" className="navbar-theme-button" onClick={onThemeToggle}>
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />} {theme === "dark" ? "Light" : "Dark"}
                </button>

                <button className="navbar-button">
                    Book Now <ArrowUpRight size={18} />
                </button>
            </div>
        </header>
    );
}