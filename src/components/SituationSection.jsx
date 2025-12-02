import React from 'react';
import './SituationSection.css';
import ConcentricCircles from './ConcentricCircles';

const SituationSection = () => {
    return (
        <section className="situation-section">
            <div className="situation-content">
                <div className="situation-header">
                    <div className="header-title-row">
                        <div className="situation-icon">
                            <div className="circle-icon"></div>
                            <div className="circle-icon circle-2"></div>
                            <div className="circle-icon circle-3"></div>
                            <div className="circle-icon circle-4"></div>
                        </div>
                        <h2>Situation actuelle</h2>
                    </div>
                    <p>En cas de vigilance météo, de perturbation cyclonique, de séisme significatif ou de mesures d'urgence (coupures d'eau, évacuations, restrictions), les consignes prioritaires sont immédiatement visibles ici.</p>
                </div>

                <div className="situation-grid">
                    <div className="situation-card">
                        <div className="card-icon">🌀</div>
                        <h3>Les niveaux de<br />vigilance</h3>
                        <div className="alert-status">Aucune alerte</div>
                        <p className="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
                        <a href="#savoir-plus" className="learn-more">En savoir plus →</a>
                    </div>

                    <div className="situation-card">
                        <div className="card-icon">🛡️</div>
                        <h3>Les bulletins de<br />sécurité</h3>
                        <div className="bulletin-list">
                            <div className="bulletin-item">📄 Lorem ipsum dolor</div>
                            <div className="bulletin-item">📄 Lorem ipsum dolor</div>
                            <div className="bulletin-item">📄 Lorem ipsum dolor</div>
                        </div>
                        <a href="#savoir-plus" className="learn-more">En savoir plus →</a>
                    </div>

                    {/* Card 3: Recommendations */}
                    <div className="situation-card">
                        <div className="card-icon">ℹ️</div>
                        <h3>Recommandations<br />immédiates</h3>
                        <div className="recommendation-content">
                            <p className="card-desc">Les recommandations immédiates selon le type d'événement</p>
                        </div>
                        <a href="#savoir-plus" className="learn-more">En savoir plus →</a>
                    </div>

                    {/* Card 4: Map */}
                    <div className="situation-card map-card">
                        <div className="card-header-row">
                            <div className="card-icon">📍</div>
                            <h3>Carte de detections</h3>
                        </div>
                        <div className="map-preview">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Mayotte_relief_location_map.jpg/280px-Mayotte_relief_location_map.jpg" alt="Mayotte Map" />
                        </div>
                        <p className="card-desc center">Localisez les risques et les danger identifiés autour de vous</p>
                        <button className="map-btn">Accéder à la carte →</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SituationSection;
