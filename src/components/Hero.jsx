import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Faire face aux risques<br />naturels, ensemble</h1>
                <p>Comprendre les risques et adopter les bons gestes<br />avant, pendant et après un événement.</p>
                <div className="hero-buttons">
                    <button className="btn btn-secondary">Actualité <span>📰</span></button>
                    <button className="btn btn-primary">Les risques →</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
