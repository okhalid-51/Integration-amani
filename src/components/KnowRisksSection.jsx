import React from 'react';
import './KnowRisksSection.css';
import ConcentricCirclesHalf from './ConcentricCirclesHalf';

const KnowRisksSection = () => {
    const risks = [
        { icon: '🌀', title: 'Cyclone', description: 'Accompagné de vents violents, fortes pluies et de tempêtes.' },
        { icon: '📉', title: 'Séisme', description: "Phénomène fréquent, lié à l'activité tectonique et volcanique à Mayotte." },
        { icon: '🌊', title: 'Inondation', description: 'Débordements intenses, débordements de ruisseaux.' },
        { icon: '🏔️', title: 'Mouvement de terrain', description: 'Glissements, effondrements, instabilités de versants.' },
        { icon: '🔥', title: 'Feux de forêt', description: 'Accéléré par la sécheresse et certaines pratiques agricoles.' },
        { icon: '🌊', title: 'Tsunami', description: "Risque lié à une activité sismique ou à l'activité volcanique." },
        { icon: '🌋', title: 'Volcan', description: 'Activité volcanique sous-marine et risque de séismes.' },
        { icon: '🏝️', title: 'Recul du trait de côte', description: 'Glissements, effondrements, instabilités de versants.' },
        { icon: '💧', title: 'Submersion marine', description: 'Montée des eaux, houles cycloniques et tempêtes.' },
        { icon: '💦', title: 'Stress hydrique', description: 'Ressource en eau fragile et dépendante des saisons.' }
    ];

    return (
        <section className="know-risks-section">
            <ConcentricCirclesHalf />
            <div className="know-risks-content">
                <h2>Connaître les risques à Mayotte</h2>

                <div className="risks-grid">
                    {risks.map((risk, index) => (
                        <div key={index} className="risk-card">
                            <div className="risk-icon">{risk.icon}</div>
                            <h3>{risk.title}</h3>
                            <p>{risk.description}</p>
                            <a href="#savoir-plus" className="learn-more">En savoir plus →</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default KnowRisksSection;
