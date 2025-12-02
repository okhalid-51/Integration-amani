import React from 'react';
import './EventsSection.css';

const EventsSection = () => {
    const events = [
        {
            day: '29',
            month: 'DEC 2025',
            title: 'Lorem ipsum dolor sit amet',
            description: 'Aliquam tempor'
        },
        {
            day: '13',
            month: 'JAN 2025',
            title: 'Lorem ipsum dolor sit amet',
            description: 'Aliquam tempor'
        },
        {
            day: '05',
            month: 'FEB 2025',
            title: 'Lorem ipsum dolor sit amet',
            description: 'Aliquam tempor'
        }
    ];

    return (
        <section className="events-section">
            <div className="events-content">
                <div className="events-left">
                    <h2>Agenda :<br />Nos prochains<br />événements</h2>
                    <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Events" className="events-image" />
                    <a href="#tous-evenements" className="see-all-link">Tous les événements →</a>
                </div>

                <div className="events-right">
                    {events.map((event, index) => (
                        <div key={index} className="event-item">
                            <div className="event-date">
                                <div className="event-day">{event.day}</div>
                                <div className="event-month">{event.month}</div>
                            </div>
                            <div className="event-info">
                                <h3>{event.title}</h3>
                                <p>{event.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventsSection;
