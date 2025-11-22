import React from 'react';
import { FaFire, FaLeaf, FaHome, FaShieldAlt } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaFire />,
      title: "Ahumado Tradicional"
    },
    {
      icon: <FaLeaf />,
      title: "100% Natural"
    },
    {
      icon: <FaHome />,
      title: "Hecho en Familia"
    },
    {
      icon: <FaShieldAlt />,
      title: "Sin Conservadores"
    }
  ];

  return (
    <div className="features-bar">
      {features.map((feature, index) => (
        <React.Fragment key={index}>
          <div className="feature">
            <span className="icon">{feature.icon}</span>
            <span className="feature-title">{feature.title}</span>
          </div>
          {index < features.length - 1 && <div className="divider">|</div>}
        </React.Fragment>
      ))}

      <style jsx>{`
        .features-bar {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          padding: 1.5rem 0;
          background-color: transparent;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-primary);
          font-weight: 700;
          font-size: 0.9rem;
          font-family: var(--font-heading);
          white-space: nowrap;
        }

        .icon {
          font-size: 1.2rem;
          display: inline-flex;
          align-items: center;
        }

        .feature-title {
          display: none;
        }

        .divider {
          color: var(--color-primary);
          opacity: 0.3;
          margin: 0 0.5rem;
        }

        /* Tablets and up - show text */
        @media (min-width: 768px) {
          .feature-title {
            display: inline;
          }

          .divider {
            margin: 0 1rem;
          }
        }

        /* Mobile optimizations */
        @media (max-width: 767px) {
          .features-bar {
            overflow-x: auto;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            gap: 0.25rem;
            scrollbar-width: none;
          }

          .features-bar::-webkit-scrollbar {
            display: none;
          }

          .feature {
            flex-shrink: 0;
            gap: 0.3rem;
          }

          .divider {
            flex-shrink: 0;
            margin: 0 0.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Features;
