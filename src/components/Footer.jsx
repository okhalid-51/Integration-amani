import React from 'react';
import { Facebook, Linkedin, Youtube, Phone, Mail, MapPin, Bell } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">


            <div className="footer-content">
                {/* Header with Logo and Socials */}
                <div className="footer-header">
                    <div className="footer-logo">
                        <div className="logo-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path d="M12 8v4" />
                                <path d="M12 16h.01" />
                            </svg>
                        </div>
                        <div className="logo-text">
                            <span className="logo-title">Risques naturels</span>
                            <span className="logo-subtitle">Mayotte</span>
                        </div>
                    </div>

                    <div className="footer-socials">
                        <a href="#" className="social-icon"><Facebook size={24} /></a>
                        <a href="#" className="social-icon"><Linkedin size={24} /></a>
                        <a href="#" className="social-icon"><Youtube size={24} /></a>
                        <a href="#" className="social-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 1 0 1 7.6 6.83 6.83 0 0 0 6-6.8V6.37a7 7 0 0 0 3.22 1.54V7.91c-.38-.45-.77-.86-1.19-1.22z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <div className="footer-divider"></div>

                {/* Main Footer Links */}
                <div className="footer-links-container">
                    <div className="footer-arc footer-arc-1"></div>
                    <div className="footer-arc footer-arc-2"></div>
                    <div className="footer-arc footer-arc-3"></div>
                    {/* Navigation Column */}
                    <div className="footer-column">
                        <h3>Navigation</h3>
                        <ul>
                            <li><a href="#">Accueil</a></li>
                            <li><a href="#">Tous les risques</a></li>
                            <li><a href="#">Comment réagir ?</a></li>
                            <li><a href="#">Localiser les risques</a></li>
                            <li><a href="#">Règlementation</a></li>
                            <li><a href="#">Actualité</a></li>
                            <li><a href="#">Evénements</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>

                    {/* Risks Column */}
                    <div className="footer-column">
                        <h3>Les risques</h3>
                        <ul>
                            <li><a href="#">Cyclone</a></li>
                            <li><a href="#">Séisme</a></li>
                            <li><a href="#">Inondation / submersion marine</a></li>
                            <li><a href="#">Mouvement de terrain</a></li>
                            <li><a href="#">Feux de forêt</a></li>
                            <li><a href="#">Tsunami</a></li>
                            <li><a href="#">Volcan</a></li>
                            <li><a href="#">Recul du trait de côte</a></li>
                            <li><a href="#">Gestion de l'eau</a></li>
                        </ul>
                    </div>

                    {/* Useful Links Column */}
                    <div className="footer-column">
                        <h3>Liens utiles</h3>
                        <ul>
                            <li><a href="#">Hébergements d'urgence</a></li>
                            <li><a href="#">Les niveaux de vigilance</a></li>
                            <li><a href="#">Les bulletins de sécurité</a></li>
                            <li><a href="#">Recommandations immédiates</a></li>
                            <li><a href="#">Carte interactive</a></li>
                            <li><a href="#">Dernières détections</a></li>
                            <li><a href="#">Documents d'aménagement et de prévention</a></li>
                            <li><a href="#">S'adapter localement</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="footer-column contact-column">
                        <h3>Coordonnées</h3>

                        <div className="contact-item">
                            <Phone size={20} className="contact-icon" />
                            <div className="contact-details">
                                <span className="contact-label">Nous appeler</span>
                                <span className="contact-value">+262 6 269 12 34 56</span>
                            </div>
                        </div>

                        <div className="contact-item">
                            <Mail size={20} className="contact-icon" />
                            <div className="contact-details">
                                <span className="contact-label">Adresse e-mail</span>
                                <span className="contact-value">info@risquesnaturels.yt</span>
                            </div>
                        </div>

                        <div className="contact-item">
                            <MapPin size={20} className="contact-icon" />
                            <div className="contact-details">
                                <span className="contact-label">Ou nous trouver</span>
                                <span className="contact-value">10 Rue Assane Ali<br />97600 Mamoudzou, YT</span>
                            </div>
                        </div>

                        <div className="emergency-box">
                            <div className="emergency-icon-box">
                                <Bell size={24} color="white" />
                            </div>
                            <div className="emergency-details">
                                <span className="emergency-label">Numéro d'urgence</span>
                                <span className="emergency-number">+262 6 269 12 34 56</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Bar */}
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <div className="copyright-text">
                        © Risques Naturels Mayotte. Tous droits réservés | Développé par les experts Anetsys
                    </div>
                    <div className="footer-bottom-links">
                        <a href="#">Mentions légales</a>
                        <span className="separator">|</span>
                        <a href="#">Confidentialité</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
