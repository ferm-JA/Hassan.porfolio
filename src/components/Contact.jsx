import React from 'react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding contact-section">
            <div className="container">
                <div className="contact-content">
                    <h2 className="big-text">Let's create something together.</h2>

                    <a href="mailto:hello@example.com" className="email-link">
                        hello@portfolio.com
                    </a>

                    <div className="social-links">
                        <a href="#" className="social-item"><Github size={24} /></a>
                        <a href="#" className="social-item"><Linkedin size={24} /></a>
                        <a href="#" className="social-item"><Twitter size={24} /></a>
                    </div>

                    <div className="footer-bottom">
                        <p>© 2026 Portfolio. All rights reserved.</p>
                    </div>
                </div>
            </div>
            <style>{`
        .contact-section {
          padding-bottom: 2rem;
        }

        .contact-content {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .big-text {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1rem;
          max-width: 800px;
        }

        .email-link {
          font-size: 1.5rem;
          font-weight: 500;
          color: var(--accent-orange);
          position: relative;
        }

        .email-link:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--accent-orange);
          transition: width 0.3s ease;
        }

        .email-link:hover:after {
          width: 100%;
        }

        .social-links {
          display: flex;
          gap: 2rem;
          margin-top: 2rem;
        }

        .social-item {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          color: var(--text-primary);
        }

        .social-item:hover {
          background-color: var(--text-primary);
          color: white;
          transform: translateY(-3px);
        }

        .footer-bottom {
          margin-top: 4rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .big-text {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Contact;
