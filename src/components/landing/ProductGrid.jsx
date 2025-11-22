import React from 'react';
import { motion } from 'framer-motion';
import CircleOutline from '../decorations/CircleOutline';
import ProductPlaceholder from './ProductPlaceholder';

const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: "Hueso Gigante",
      description: "Hueso Ahumado Loko - Cocido 12 horas en horno de barro tradicional",
      price: "Bs 85",
      type: "bone",
      accentColor: "orange"
    },
    {
      id: 2,
      name: "Higado Chips",
      description: "Crujiente, nutritivo y lleno de hierro. El snack favorito de tu perro",
      price: "Bs 120",
      type: "chips",
      accentColor: "blue"
    },
    {
      id: 3,
      name: "Loko Mix",
      description: "Variedad deshidratada perfecta para entrenamiento y premios diarios",
      price: "Bs 150",
      type: "mix",
      accentColor: "yellow"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <section className="product-section" id="shop">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Nuestros <span className="text-primary">Favoritos</span>
        </motion.h2>

        <motion.div
          className="product-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              className="product-card"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="card-image-container">
                <CircleOutline
                  color={product.accentColor}
                  size={200}
                  offset={10}
                >
                  <ProductPlaceholder type={product.type} />
                </CircleOutline>
              </div>

              <div className="card-content">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <button className="product-btn">
                  <span className="btn-text">Ver Producto</span>
                  <span className="btn-price">{product.price}</span>
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        .product-section {
          padding: var(--spacing-lg) 0;
          background-color: var(--color-bg);
        }

        .section-title {
          text-align: center;
          font-family: var(--font-heading);
          font-size: var(--text-section);
          font-weight: 800;
          margin-bottom: var(--spacing-lg);
          color: var(--color-text);
        }

        .section-title .text-primary {
          color: var(--color-primary);
        }

        .product-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-md);
        }

        .product-card {
          background: var(--color-white);
          border-radius: var(--radius-md);
          padding: var(--spacing-md);
          box-shadow: var(--shadow-soft);
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          cursor: pointer;
        }

        .product-card:hover {
          box-shadow: var(--shadow-elevated);
        }

        .card-image-container {
          width: 200px;
          height: 200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }

        .product-card:hover .card-image-container {
          transform: scale(1.02);
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          text-align: center;
          flex: 1;
        }

        .product-name {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--color-text);
          margin: 0;
          line-height: 1.2;
        }

        .product-description {
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--color-text);
          opacity: 0.75;
          line-height: 1.6;
          margin: 0;
          flex: 1;
        }

        .product-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          background: var(--gradient-button);
          color: var(--color-white);
          padding: 12px 24px;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: var(--text-small);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          border: 2px solid var(--color-charcoal);
          box-shadow: var(--shadow-hard);
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          cursor: pointer;
          margin-top: auto;
          width: 100%;
        }

        .product-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: var(--shadow-hover);
        }

        .product-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 0 0 0 var(--color-charcoal);
        }

        .product-btn:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .btn-text {
          flex: 1;
        }

        .btn-price {
          background: rgba(255, 255, 255, 0.2);
          padding: 4px 12px;
          border-radius: var(--radius-pill);
          font-size: 0.85rem;
        }

        /* Tablet */
        @media (min-width: 768px) {
          .product-section {
            padding: var(--spacing-xl) 0;
          }

          .product-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: var(--spacing-lg);
          }

          .product-card {
            padding: var(--spacing-md);
          }

          .card-image-container {
            width: 180px;
            height: 180px;
          }
        }

        /* Desktop */
        @media (min-width: 1024px) {
          .product-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .product-card {
            padding: 2rem;
          }

          .card-image-container {
            width: 200px;
            height: 200px;
          }

          .product-name {
            font-size: 1.75rem;
          }
        }

        /* Mobile */
        @media (max-width: 767px) {
          .product-section {
            padding: var(--spacing-lg) 0;
          }

          .product-card {
            padding: 1.5rem;
          }

          .card-image-container {
            width: 160px;
            height: 160px;
          }

          .product-name {
            font-size: 1.4rem;
          }

          .product-description {
            font-size: 0.9rem;
          }

          .product-btn {
            padding: 10px 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductGrid;
