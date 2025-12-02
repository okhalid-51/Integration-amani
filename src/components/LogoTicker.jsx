import React from 'react';
import './LogoTicker.css';

const LogoTicker = () => {
    return (
        <div className="ticker-container">
            <div className="ticker-track">
                {/* Repeat logos enough times for smooth infinite scroll */}
                {[...Array(10)].map((_, i) => (
                    <div className="ticker-item" key={i}>
                        <h2>Logo</h2>
                    </div>
                ))}
                {/* Duplicate for seamless loop */}
                {[...Array(10)].map((_, i) => (
                    <div className="ticker-item" key={`dup-${i}`}>
                        <h2>Logo</h2>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LogoTicker;
