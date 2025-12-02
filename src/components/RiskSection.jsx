import React from 'react';
import './RiskSection.css';

const RiskSection = () => {
    return (
        <section className="risk-section">
            <div className="risk-image-container">
                <img
                    src="https://images.unsplash.com/photo-1542332213-31f87348057f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                    alt="Mayotte Landscape"
                    className="risk-main-image"
                />
                <div className="stat-card stat-cyclone">
                    <span className="stat-number">6</span>
                    <span className="stat-text">Cyclones enregistrés<br />entre 2024 et 2025</span>
                </div>
                <div className="stat-card stat-seisme">
                    <span className="stat-number">16</span>
                    <span className="stat-text">Séismes detectés<br />en 2025</span>
                </div>
                <div className="stat-card stat-flood">
                    <span className="stat-number">6</span>
                    <span className="stat-text">Cas d'innodations en<br />2025</span>
                </div>
            </div>

            <div className="risk-content">
                <h2>Mayotte fait face à de nombreux<br />risques naturels</h2>

                <div className="risk-tags">
                    <span className="tag-item">🌀 Cyclone</span>
                    <span className="tag-item">📉 Séisme</span>
                    <span className="tag-item">🌊 Inondation / submersion marine</span>
                    <span className="tag-item">🧗 Mouvement de terrain</span>
                    <span className="tag-item">🔥 Feux de forêt</span>
                    <span className="tag-item">🌊 Tsunami</span>
                    <span className="tag-item">🌋 Volcan</span>
                    <span className="tag-item">💧 Gestion de l'eau</span>
                    <span className="tag-item">🏝️ Recul du trait de côte</span>
                </div>

                <p className="risk-description">
                    Cette plateforme a été conçue pour offrir une plateforme unique d'information, de prévention et d'accompagnement, accessible à tous : habitants, collectivités, professionnels et acteurs associatifs. Vous y trouverez les documents officiels, les cartes interactives, les guides pratiques et les ressources essentielles pour mieux comprendre les dangers et adopter les bons comportements.
                </p>
            </div>
        </section>
    );
};

export default RiskSection;
