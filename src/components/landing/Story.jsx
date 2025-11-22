import React from 'react';
import { FaFireAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Squiggle, Zigzag, Star } from '../decorations/Doodles';

const Story = () => {
  return (
    <section className="story-section" id="story">
      {/* Background doodles */}
      <div className="doodle-bg" aria-hidden="true">
        <div className="doodle doodle-1">
          <Squiggle
            color="rgba(255, 255, 255, 0.15)"
            width={100}
            height={60}
            rotation={-20}
          />
        </div>
        <div className="doodle doodle-2">
          <Squiggle
            color="rgba(255, 255, 255, 0.1)"
            width={80}
            height={50}
            rotation={45}
          />
        </div>
        <div className="doodle doodle-3">
          <Zigzag
            color="rgba(255, 255, 255, 0.12)"
            width={90}
            height={55}
            rotation={15}
          />
        </div>
        <div className="doodle doodle-4">
          <Star
            color="rgba(255, 255, 255, 0.1)"
            size={45}
            rotation={-15}
          />
        </div>
        <div className="doodle doodle-5">
          <Zigzag
            color="rgba(255, 255, 255, 0.08)"
            width={70}
            height={45}
            rotation={-30}
          />
        </div>
      </div>

      <div className="container story-container">
        <motion.div
          className="story-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <motion.div
            className="icon-badge"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4, type: 'spring' }}
            viewport={{ once: true }}
          >
            <FaFireAlt aria-hidden="true" />
          </motion.div>

          <h2>
            Que nos hace
            <br />
            <span className="text-highlight">Lokos?</span>
          </h2>

          <p>
            En HuesoLoko no usamos hornos industriales. Usamos un <strong>horno de barro tradicional</strong>,
            construido a mano para darle a nuestros premios un sabor ahumado inigualable.
          </p>

          <p>
            Cada hueso se cocina lentamente con madera de arboles frutales, bloqueando nutrientes
            y logrando esa textura crujiente que tu perro ama. Sin quimicos, sin prisa.
          </p>

          <motion.button
            className="btn-story"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            NUESTRA HISTORIA
          </motion.button>
        </motion.div>
      </div>

      <style jsx>{`
        .story-section {
          background-color: #D95D39;
          color: white;
          padding: 8rem 0;
          position: relative;
          overflow: hidden;
          margin-top: 4rem;
          clip-path: polygon(0 5%, 100% 0, 100% 95%, 0 100%);
        }

        .doodle-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
          pointer-events: none;
          overflow: hidden;
        }

        .doodle {
          position: absolute;
          opacity: 0.5;
        }

        .doodle-1 {
          top: 15%;
          left: 5%;
        }

        .doodle-2 {
          top: 25%;
          right: 8%;
        }

        .doodle-3 {
          bottom: 20%;
          left: 10%;
        }

        .doodle-4 {
          bottom: 30%;
          right: 5%;
        }

        .doodle-5 {
          top: 60%;
          right: 15%;
        }

        .story-container {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
        }

        .story-content {
          max-width: 700px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .icon-badge {
          font-size: 2.5rem;
          color: var(--color-accent-yellow);
          margin-bottom: 2rem;
          background: rgba(255, 255, 255, 0.12);
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .story-content h2 {
          color: white;
          font-family: var(--font-heading);
          font-size: var(--text-section);
          font-weight: 800;
          margin-bottom: 2rem;
          line-height: 1.2;
        }

        .story-content h2 .text-highlight {
          color: var(--color-accent-yellow);
        }

        .story-content p {
          font-family: var(--font-body);
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          line-height: 1.8;
          opacity: 0.95;
          font-weight: 400;
        }

        .story-content p strong {
          font-weight: 700;
        }

        .btn-story {
          margin-top: 1.5rem;
          background: white;
          color: #D95D39;
          padding: 15px 40px;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
          box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.2);
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .btn-story:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0px rgba(0, 0, 0, 0.2);
        }

        .btn-story:active {
          transform: translate(2px, 2px);
          box-shadow: 2px 2px 0px rgba(0, 0, 0, 0.2);
        }

        .btn-story:focus {
          outline: 2px solid rgba(255, 255, 255, 0.5);
          outline-offset: 2px;
        }

        /* Tablet */
        @media (min-width: 768px) {
          .story-section {
            padding: 10rem 0;
            margin-top: 6rem;
          }

          .story-content p {
            font-size: 1.15rem;
          }
        }

        /* Mobile optimizations */
        @media (max-width: 767px) {
          .story-section {
            padding: 5rem 0;
            margin-top: 2rem;
            clip-path: polygon(0 3%, 100% 0, 100% 97%, 0 100%);
          }

          .icon-badge {
            width: 70px;
            height: 70px;
            font-size: 2rem;
            margin-bottom: 1.5rem;
          }

          .story-content h2 {
            font-size: clamp(1.75rem, 5vw, 2.5rem);
            margin-bottom: 1.5rem;
          }

          .story-content p {
            font-size: 1rem;
            margin-bottom: 1rem;
            line-height: 1.7;
          }

          .btn-story {
            padding: 12px 30px;
            font-size: 0.9rem;
          }

          .doodle-bg {
            opacity: 0.7;
          }

          .doodle {
            transform: scale(0.8);
          }
        }

        /* Very small screens */
        @media (max-width: 360px) {
          .story-section {
            padding: 4rem 0;
          }

          .story-content h2 {
            font-size: 1.5rem;
          }

          .story-content p {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Story;
