import React from 'react';
import profileImg from '../assets/profile.png';

const Hero = () => {
    return (
        <section className="hero section-padding">
            <div className="container hero-content">
                <div className="hero-text">
                    <h1>Crafting digital experiences with heart.</h1>
                    <p className="bio">
                        I'm a creative developer who bridges the gap between design and engineering.
                        I build accessible, pixel-perfect, and performant web experiences.
                    </p>
                    <div className="cta-group">
                        <button className="btn-primary">View Work</button>
                        <button className="btn-secondary">Contact Me</button>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="image-wrapper">
                        <img src={profileImg} alt="Profile" />
                    </div>
                </div>
            </div>
            <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 100px; /* Offset for fixed navbar */
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-text h1 {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }

        .hero-text .bio {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin-bottom: 2rem;
        }

        .cta-group {
          display: flex;
          gap: 1rem;
        }

        .btn-primary {
          background-color: var(--accent-orange);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          font-weight: 600;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 162, 57, 0.3);
        }

        .btn-secondary {
          border: 2px solid var(--text-primary);
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .btn-secondary:hover {
          background-color: var(--text-primary);
          color: white;
        }

        .image-wrapper {
          position: relative;
          width: 100%;
          max-width: 450px;
          aspect-ratio: 1;
          overflow: hidden;
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          animation: blob 8s ease-in-out infinite;
          box-shadow: 20px 20px 60px rgba(0,0,0,0.1);
          margin: 0 auto;
        }

        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @keyframes blob {
          0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
          100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }

          .hero-text h1 {
            font-size: 2.5rem;
          }

          .hero-text .bio {
            margin: 0 auto 2rem;
          }

          .cta-group {
            justify-content: center;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
