import React from 'react';
import { Download } from 'lucide-react';
import './PreparationSection.css';

const PreparationSection = () => {
    return (
        <section className="preparation-section">
            <div className="preparation-content">
                <div className="preparation-left">
                    <h2>Anticiper : se préparer<br />avant la crise</h2>
                    <p>Retrouvez ici l'ensemble des ressources, stratégies et bonnes pratiques pour anticiper les risques naturels à Mayotte. Soyez préparés pour comprendre les mesures de prévention, préparer la réponse commune et identifier les zones à risque.</p>

                    <div className="images">
                        <img src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Preparation" className="preparation-image" />
                        <div className="arc arc-1"></div>
                        <div className="arc arc-2"></div>
                        <div className="arc arc-3"></div>
                        <div className="arc arc-4"></div>
                        <div className="arc arc-5"></div>
                        <div className="arc arc-6"></div>
                    </div>
                </div>

                <div className="preparation-right">
                    <h3>Maîtriser l'urbanisme et<br />comprendre les documents<br />d'information et de prévention</h3>
                    <p className="subtitle">Vous trouverez ici l'ensemble des documents d'urbanisme et de prévention liés aux risques à Mayotte.</p>

                    <div className="document-list">
                        <div className="document-item">
                            <span className="doc-icon">📄</span>
                            <div className="doc-info">
                                <span className="doc-text">PPRN</span>
                                <span className="doc-subtitle">Plan de Prévention des Risques Naturels</span>
                            </div>
                            <Download className="download-icon" size={20} />
                        </div>
                        <div className="document-item">
                            <span className="doc-icon">📄</span>
                            <div className="doc-info">
                                <span className="doc-text">PPR / PER</span>
                            </div>
                            <Download className="download-icon" size={20} />
                        </div>
                        <div className="document-item">
                            <span className="doc-icon">📄</span>
                            <div className="doc-info">
                                <span className="doc-text">DICR</span>
                            </div>
                            <Download className="download-icon" size={20} />
                        </div>
                        <div className="document-item highlighted">
                            <span className="doc-icon">📄</span>
                            <div className="doc-info">
                                <span className="doc-text">Documents et responsabilité citoyens</span>
                            </div>
                            <Download className="download-icon" size={20} />
                        </div>
                        <div className="document-item highlighted">
                            <span className="doc-icon">📄</span>
                            <div className="doc-info">
                                <span className="doc-text">Documents d'urbanisme des communes</span>
                            </div>
                            <Download className="download-icon" size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PreparationSection;
