import React from 'react';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: FaInstagram,
      href: '#instagram',
      label: 'Siguenos en Instagram'
    },
    {
      name: 'Facebook',
      icon: FaFacebook,
      href: '#facebook',
      label: 'Visitanos en Facebook'
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      href: '#whatsapp',
      label: 'Contactanos por WhatsApp'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="container footer-content">
        {/* Logo */}
        <motion.div
          className="footer-logo"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          HUESO<span className="text-primary">LOKO</span>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="footer-links"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              className="social-link"
              title={social.label}
              aria-label={social.label}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <social.icon size={24} aria-hidden="true" />
            </motion.a>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="tagline"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
        >
          Hecho con amor y barro en Cochabamba
        </motion.p>

        {/* Copyright */}
        <motion.p
          className="copyright"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          viewport={{ once: true }}
        >
          &copy; {new Date().getFullYear()} HuesoLoko. Todos los derechos reservados.
        </motion.p>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--color-charcoal);
          color: white;
          text-align: center;
          padding: 4rem 0 3rem;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .footer-logo {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 800;
          color: white;
          letter-spacing: -0.02em;
        }

        .footer-logo .text-primary {
          color: var(--color-primary);
        }

        .footer-links {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1.5rem;
        }

        .social-link {
          color: white;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          min-width: 44px;
          min-height: 44px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.1);
        }

        .social-link:hover {
          background-color: var(--color-primary);
        }

        .social-link:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .social-link:active {
          transform: scale(0.95);
        }

        .tagline {
          font-family: var(--font-body);
          font-size: 1rem;
          opacity: 0.9;
          margin: 0;
          font-weight: 500;
          max-width: 300px;
          line-height: 1.6;
        }

        .copyright {
          font-family: var(--font-body);
          font-size: 0.85rem;
          opacity: 0.6;
          margin: 0;
        }

        @media (min-width: 768px) {
          .footer {
            padding: 5rem 0 3rem;
          }

          .footer-content {
            gap: 2.5rem;
          }

          .footer-logo {
            font-size: 2rem;
          }

          .footer-links {
            gap: 2rem;
          }

          .social-link {
            width: 52px;
            height: 52px;
          }

          .tagline {
            font-size: 1.1rem;
          }
        }

        @media (max-width: 767px) {
          .footer {
            padding: 3rem 0 2rem;
          }

          .footer-content {
            gap: 1.5rem;
          }

          .footer-logo {
            font-size: 1.5rem;
          }

          .footer-links {
            gap: 1.25rem;
          }

          .social-link {
            width: 44px;
            height: 44px;
          }

          .tagline {
            font-size: 0.95rem;
          }

          .copyright {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
