import React from 'react';

const BentoGrid = () => {
    return (
        <section id="work" className="section-padding">
            <div className="container">
                <h2 className="section-title">Selected Work</h2>
                <div className="bento-grid">
                    <div className="card project-large">
                        <div className="card-content">
                            <h3>E-Commerce Platform</h3>
                            <p>A full-stack shopping experience with real-time inventory.</p>
                            <div className="tags">
                                <span>React</span>
                                <span>Node.js</span>
                            </div>
                        </div>
                    </div>
                    <div className="card stat-box">
                        <h3>5+</h3>
                        <p>Years Experience</p>
                    </div>
                    <div className="card stat-box">
                        <h3>20+</h3>
                        <p>Projects Delivered</p>
                    </div>
                    <div className="card project-medium">
                        <div className="card-content">
                            <h3>Task Management App</h3>
                            <p>Productivity tool for remote teams.</p>
                            <div className="tags">
                                <span>Vue</span>
                                <span>Firebase</span>
                            </div>
                        </div>
                    </div>
                    <div className="card project-medium-2">
                        <div className="card-content">
                            <h3>Portfolio V1</h3>
                            <p>Previous iteration of my personal site.</p>
                            <div className="tags">
                                <span>HTML/CSS</span>
                                <span>JS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .section-title {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          text-align: center;
        }

        .bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, 300px);
          gap: 1.5rem;
        }

        .card {
          background-color: white;
          border-radius: 20px;
          padding: 2rem;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.05);
        }
        
        /* Specific Card Styling */
        .project-large {
          grid-column: span 2;
          grid-row: span 2;
          background-color: #F8F4E3; /* Lighter Cream */
        }
        
        .project-large:hover {
           background-color: var(--secondary-olive);
           color: white;
        }

        .stat-box {
          grid-column: span 1;
          grid-row: span 1;
          align-items: center;
          justify-content: center;
          text-align: center;
          background-color: var(--secondary-sage);
          color: white;
        }
        
        .stat-box h3 {
           font-size: 3rem;
           color: white;
           margin-bottom: 0.5rem;
        }

        .project-medium {
          grid-column: span 1;
          grid-row: span 1;
        }
        
        .project-medium-2 {
            grid-column: span 1;
            grid-row: span 1;
        }

        .card-content h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .tags {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
          flex-wrap: wrap;
        }

        .tags span {
          background: rgba(0,0,0,0.05);
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        @media (max-width: 900px) {
          .bento-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: auto;
          }
          
          .project-large {
            grid-column: span 2;
            height: 400px;
          }
          
          .stat-box, .project-medium, .project-medium-2 {
            grid-column: span 1;
            height: 250px;
          }
        }

         @media (max-width: 600px) {
           .bento-grid {
             grid-template-columns: 1fr;
           }
           .project-large, .stat-box, .project-medium, .project-medium-2 {
             grid-column: span 1;
           }
         }
      `}</style>
        </section>
    );
};

export default BentoGrid;
