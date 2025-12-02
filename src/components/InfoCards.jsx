import React from 'react';
import './InfoCards.css';

const InfoCards = () => {
    return (
        <section className="info-cards-container">
            {/* Left Card: Detections */}
            <div className="card left-card">
                <div className="card-header">
                    <h3><span>📡</span> Détections récentes</h3>
                    <a href="#tout-voir" className="see-all">Tout voir →</a>
                </div>
                <p className="card-subtitle">Retrouvez les derniers dangers et catastrophes naturelles détectés autour de Mayotte.</p>

                <div className="detection-list">
                    <div className="detection-item">
                        <div className="icon-box water">🌊</div>
                        <div className="detection-info">
                            <h4>Innodation</h4>
                            <span className="location">SADA</span> <span className="type">Courants pluviaux</span>
                        </div>
                        <div className="detection-meta">
                            <span className="date">📅 14 Septembre 2025</span>
                            <span className="risk">🕒 Risque <span className="dots orange">●●●●●</span> 2/5</span>
                        </div>
                    </div>

                    <div className="detection-item">
                        <div className="icon-box land">🏔️</div>
                        <div className="detection-info">
                            <h4>Mouvement de Terrain</h4>
                            <span className="location">KOUNGOU</span> <span className="type">Eboulement</span>
                        </div>
                        <div className="detection-meta">
                            <span className="date">📅 06 Juin 2025</span>
                            <span className="risk">🕒 Risque <span className="dots red">●●●●●</span> 3/5</span>
                        </div>
                    </div>

                    <div className="detection-item">
                        <div className="icon-box wind">🌀</div>
                        <div className="detection-info">
                            <h4>Cyclone Chido</h4>
                            <span className="location">TOUTE L'ÎLE</span> <span className="type">Dépression tropicale</span>
                        </div>
                        <div className="detection-meta">
                            <span className="date">📅 14 Décembre 2024</span>
                            <span className="risk">🕒 Risque <span className="dots high">●●●●●</span> 5/5</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Card: Publication */}
            <div className="card right-card">
                <div className="card-header-overlay">
                    <span>📰 Dernière publication</span>
                </div>
                <div className="card-content-overlay">
                    <h2>Mise en place d’un nouvel outil de vigilance pour les fortes pluies à Mayotte</h2>
                    <span className="tag">ACTUALITÉ</span>
                    <div className="card-footer">
                        <span>📅 29 Novembre 2025</span>
                        <a href="#lire" className="read-more">Lire l'article →</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfoCards;
