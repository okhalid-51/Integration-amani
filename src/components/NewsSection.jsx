import React from 'react';
import './NewsSection.css';

const NewsSection = () => {
    const articles = [
        {
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
            title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
            tag: 'ACTUALITÉ',
            date: '13 novembre'
        },
        {
            image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
            title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
            tag: 'ACTUALITÉ',
            date: '13 novembre'
        },
        {
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
            title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
            tag: 'ACTUALITÉ',
            date: '13 novembre'
        }
    ];

    return (
        <section className="news-section">
            <h2>Actualité</h2>

            <div className="news-grid">
                {articles.map((article, index) => (
                    <div key={index} className="news-card">
                        <div className="news-image">
                            <img src={article.image} alt={article.title} />
                            <div className="news-arc news-arc-1"></div>
                            <div className="news-arc news-arc-2"></div>
                            <div className="news-arc news-arc-3"></div>
                            <div className="news-arc news-arc-4"></div>
                            <div className="news-arc news-arc-5"></div>
                            <div className="news-arc news-arc-6"></div>
                        </div>
                        <div className="news-content">
                            <p className="news-text">{article.title}</p>
                            <div className="news-footer">
                                <span className="news-tag">{article.tag}</span>
                                <span className="news-date">📅 {article.date}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="news-action">
                <a href="#toutes-actualites" className="see-all-btn">Toutes Actualités →</a>
            </div>
        </section>
    );
};

export default NewsSection;
