import React from 'react';
import { motion } from 'framer-motion';
import CircleOutline from '../decorations/CircleOutline';
import ProductPlaceholder from './ProductPlaceholder';
import { Squiggle, Zigzag, Star, CurvedArrow } from '../decorations/Doodles';

const Hero = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section className="hero-section">
      {/* Orange Gradient Background with Doodles */}
      <div className="hero-bg" aria-hidden="true">
        <div className="doodle doodle-1">
          <Squiggle
            color="rgba(255, 255, 255, 0.15)"
            width={120}
            height={80}
            rotation={-15}
          />
        </div>
        <div className="doodle doodle-2">
          <Zigzag
            color="rgba(255, 255, 255, 0.12)"
            width={100}
            height={60}
            rotation={45}
          />
        </div>
        <div className="doodle doodle-3">
          <Star
            color="rgba(255, 255, 255, 0.15)"
            size={50}
            rotation={15}
          />
        </div>
        <div className="doodle doodle-4">
          <Squiggle
            color="rgba(255, 255, 255, 0.1)"
            width={90}
            height={55}
            rotation={30}
          />
        </div>
        <div className="doodle doodle-5">
          <Zigzag
            color="rgba(255, 255, 255, 0.12)"
            width={80}
            height={50}
            rotation={-20}
          />
        </div>
        <div className="doodle doodle-6">
          <Star
            color="rgba(255, 255, 255, 0.1)"
            size={40}
            rotation={-30}
          />
        </div>
      </div>

      {/* Cream Content Card */}
      <div className="hero-card">
        {/* Hero Content - Text left, Images right */}
        <motion.div
          className="hero-container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Text Content */}
          <motion.div className="hero-text" variants={itemVariants}>
            <h1>
              Premios<br />
              <span className="text-primary">naturales.</span>
              <br />
              horneados<br />
              <span className="text-primary">con amor.</span>
            </h1>

            <p className="hero-subtitle">
              Elaborados a mano en Cochabamba con ingredientes 100% naturales. 12 horas en horno de barro tradicional.
            </p>

            <button className="btn-cta">
              VER PRODUCTOS
              <span className="btn-arrows">&raquo;</span>
            </button>
          </motion.div>

          {/* Right: Product Images Group */}
          <motion.div className="hero-visual" variants={itemVariants}>
            <div className="images-group">
              {/* Image 1: Bone - Orange outline */}
              <motion.div
                className="image-wrapper image-1"
                variants={imageVariants}
              >
                <CircleOutline color="orange" size={140}>
                  <ProductPlaceholder type="bone" />
                </CircleOutline>
              </motion.div>

              {/* Image 2: Chips - Blue outline (larger, center) */}
              <motion.div
                className="image-wrapper image-2"
                variants={imageVariants}
              >
                <CircleOutline color="blue" size={180}>
                  <ProductPlaceholder type="chips" />
                </CircleOutline>
              </motion.div>

              {/* Image 3: Mix - Yellow outline */}
              <motion.div
                className="image-wrapper image-3"
                variants={imageVariants}
              >
                <CircleOutline color="yellow" size={140}>
                  <ProductPlaceholder type="mix" />
                </CircleOutline>
              </motion.div>

              {/* Decorative doodles around images */}
              <div className="image-doodle image-doodle-1" aria-hidden="true">
                <Squiggle
                  color="var(--color-accent-blue)"
                  width={70}
                  height={45}
                  rotation={20}
                />
              </div>
              <div className="image-doodle image-doodle-2" aria-hidden="true">
                <Zigzag
                  color="var(--color-accent-yellow)"
                  width={60}
                  height={40}
                  rotation={-15}
                />
              </div>
              <div className="image-doodle image-doodle-3" aria-hidden="true">
                <CurvedArrow
                  color="var(--color-primary)"
                  size={45}
                  direction="right"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Features Badges Bar at Bottom */}
        <motion.div
          className="features-badges-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="feature-badge">
            <span className="badge-icon" role="img" aria-label="Fuego">&#128293;</span>
            <span className="badge-text">Ahumado Tradicional</span>
          </div>
          <div className="badge-divider" aria-hidden="true">|</div>

          <div className="feature-badge">
            <span className="badge-icon" role="img" aria-label="Hoja">&#127807;</span>
            <span className="badge-text">100% Natural</span>
          </div>
          <div className="badge-divider" aria-hidden="true">|</div>

          <div className="feature-badge">
            <span className="badge-icon" role="img" aria-label="Casa">&#127968;</span>
            <span className="badge-text">Hecho en Familia</span>
          </div>
          <div className="badge-divider" aria-hidden="true">|</div>

          <div className="feature-badge">
            <span className="badge-icon" role="img" aria-label="Sin conservadores">&#10007;</span>
            <span className="badge-text">Sin Conservadores</span>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .hero-section {
          background: var(--gradient-hero);
          padding: 2rem 0 3rem;
          position: relative;
          overflow: hidden;
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Background Doodles */
        .hero-bg {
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
          top: 10%;
          left: 5%;
        }

        .doodle-2 {
          top: 20%;
          right: 8%;
        }

        .doodle-3 {
          bottom: 30%;
          left: 3%;
        }

        .doodle-4 {
          bottom: 15%;
          right: 5%;
        }

        .doodle-5 {
          top: 50%;
          left: 10%;
        }

        .doodle-6 {
          top: 35%;
          right: 12%;
        }

        /* Cream Content Card */
        .hero-card {
          background-color: var(--color-cream);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          margin: 0 1rem;
          max-width: 1200px;
          width: 100%;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
          z-index: 2;
          position: relative;
        }

        .hero-container {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          align-items: center;
        }

        /* Text Content */
        .hero-text {
          text-align: center;
          width: 100%;
        }

        .hero-text h1 {
          font-family: var(--font-heading);
          font-size: var(--text-hero);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--color-text);
        }

        .hero-text h1 .text-primary {
          color: var(--color-primary);
        }

        .hero-subtitle {
          font-family: var(--font-body);
          font-size: var(--text-body);
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 2rem;
          line-height: 1.7;
          max-width: 450px;
          margin-left: auto;
          margin-right: auto;
          opacity: 0.85;
        }

        /* CTA Button */
        .btn-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--gradient-button);
          color: var(--color-white);
          padding: 14px 32px;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: var(--text-small);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border: 2px solid var(--color-charcoal);
          box-shadow: var(--shadow-hard);
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          cursor: pointer;
        }

        .btn-cta:hover {
          transform: translate(-2px, -2px);
          box-shadow: var(--shadow-hover);
        }

        .btn-cta:active {
          transform: translate(2px, 2px);
          box-shadow: 0 0 0 var(--color-charcoal);
        }

        .btn-cta:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .btn-arrows {
          font-size: 1.3rem;
          line-height: 1;
          margin-left: 0.25rem;
        }

        /* Product Images */
        .hero-visual {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .images-group {
          position: relative;
          width: 100%;
          max-width: 450px;
          height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-wrapper {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }

        .image-wrapper:hover {
          transform: scale(1.05);
        }

        .image-1 {
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          z-index: 1;
        }

        .image-1:hover {
          transform: translateY(-50%) scale(1.05);
        }

        .image-2 {
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 3;
        }

        .image-2:hover {
          transform: translate(-50%, -50%) scale(1.05);
        }

        .image-3 {
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
        }

        .image-3:hover {
          transform: translateY(-50%) scale(1.05);
        }

        /* Image Doodles */
        .image-doodle {
          position: absolute;
          pointer-events: none;
          z-index: 4;
        }

        .image-doodle-1 {
          top: 5%;
          right: 15%;
        }

        .image-doodle-2 {
          bottom: 10%;
          left: 10%;
        }

        .image-doodle-3 {
          bottom: 25%;
          right: 5%;
        }

        /* Features Badges Bar */
        .features-badges-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding-top: 2rem;
          margin-top: 2rem;
          border-top: 2px solid rgba(0, 0, 0, 0.05);
          overflow-x: auto;
          overflow-y: hidden;
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding-bottom: 0.5rem;
        }

        .features-badges-bar::-webkit-scrollbar {
          display: none;
        }

        .feature-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-primary);
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .badge-icon {
          font-size: 1.3rem;
          display: inline-flex;
          line-height: 1;
        }

        .badge-text {
          display: none;
        }

        .badge-divider {
          color: var(--color-primary);
          opacity: 0.25;
          flex-shrink: 0;
          font-weight: 300;
        }

        /* Tablet and up - show badge text */
        @media (min-width: 480px) {
          .badge-text {
            display: inline;
          }
        }

        /* Tablets and up */
        @media (min-width: 768px) {
          .hero-section {
            padding: 3rem 0;
          }

          .hero-card {
            padding: 3.5rem;
            margin: 0 var(--spacing-md);
          }

          .hero-container {
            flex-direction: row;
            align-items: center;
            gap: 3rem;
          }

          .hero-text {
            text-align: left;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .hero-subtitle {
            margin-left: 0;
            margin-right: 0;
          }

          .hero-visual {
            flex: 1;
          }

          .images-group {
            height: 400px;
            max-width: 500px;
          }

          .features-badges-bar {
            gap: 1.25rem;
          }
        }

        /* Desktop */
        @media (min-width: 1024px) {
          .hero-card {
            padding: 4rem;
          }

          .hero-container {
            gap: 4rem;
          }

          .images-group {
            height: 450px;
          }
        }

        /* Mobile optimizations */
        @media (max-width: 767px) {
          .hero-section {
            min-height: auto;
            padding: 1.5rem 0 2rem;
          }

          .hero-card {
            padding: 2rem 1.5rem;
            margin: 0 0.75rem;
            border-radius: var(--radius-md);
          }

          .hero-container {
            gap: 2rem;
          }

          .hero-text h1 {
            font-size: clamp(2rem, 7vw, 3rem);
          }

          .images-group {
            height: 260px;
            max-width: 320px;
          }

          .image-1,
          .image-3 {
            width: 100px;
            height: 100px;
          }

          .image-2 {
            width: 130px;
            height: 130px;
          }

          .image-doodle {
            display: none;
          }

          .features-badges-bar {
            padding-top: 1.5rem;
            margin-top: 1.5rem;
            gap: 0.5rem;
            justify-content: flex-start;
            padding-left: 0.5rem;
            padding-right: 0.5rem;
          }

          .feature-badge {
            font-size: 0.8rem;
          }

          .badge-icon {
            font-size: 1.1rem;
          }
        }

        /* Very small screens */
        @media (max-width: 360px) {
          .hero-card {
            padding: 1.5rem 1rem;
          }

          .images-group {
            height: 220px;
            max-width: 280px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
