import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <div className="logo-icon"></div>
                <div className="logo-text">
                    <span>Risques naturels</span>
                    <span>Mayotte</span>
                </div>
            </div>
            <div className="navbar-links">
                <a href="#risques">Les risques <span>▼</span></a>
                <a href="#reagir">Comment réagir ?</a>
                <a href="#localiser">Localiser les risques</a>
                <a href="#reglementation">Reglementation</a>
                <a href="#actualite">Actualité</a>
            </div>
            <div className="navbar-action">
                <button className="contact-btn">Contact →</button>
            </div>
        </nav>
    );
};

export default Navbar;
