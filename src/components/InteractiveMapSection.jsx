import React from 'react';
import './InteractiveMapSection.css';
import ConcentricCircles from './ConcentricCircles';

const InteractiveMapSection = () => {
    return (
        <section className="map-section">
            <ConcentricCircles />
            <div className="map-content">
                <div className="map-left">
                    <div className="legend">
                        <h2>Carte interactive<br />des risques</h2>
                        <p>Visualisez les zones exposées et les périmètres.</p>
                        <h3>Légende</h3>
                        <div className="legend-items">

                            <div className="legend-item">
                                <span className="legend-color cyclone"></span>
                                <span>Cyclone</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color seisme"></span>
                                <span>Séisme</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color tsunami"></span>
                                <span>TSUNAMI</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color terrain"></span>
                                <span>Mouvement de terrain</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color foret"></span>
                                <span>Feux de forêt</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color submersion"></span>
                                <span>Submersion marine</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color cote"></span>
                                <span>Recul du trait de côte</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-color hydrique"></span>
                                <span>Stress hydrique</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="map-right">
                    <div className="map-container">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Mayotte_relief_location_map.jpg/800px-Mayotte_relief_location_map.jpg" alt="Carte de Mayotte" />
                        <div className="map-markers">
                            <div className="marker marker-1"></div>
                            <div className="marker marker-2"></div>
                            <div className="marker marker-3"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InteractiveMapSection;
