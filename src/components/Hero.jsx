import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';
import { container } from '../../styled-system/patterns';

const floatingOrb = {
  initial: { scale: 0.8, opacity: 0 },
  animate: {
    scale: [0.8, 1.1, 0.8],
    opacity: [0.3, 0.6, 0.3],
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const child = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
};

function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className={css({
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        pt: { base: '80px', md: 0 },
      })}
    >
      <div
        className={css({
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        })}
      >
        <motion.div
          variants={floatingOrb}
          initial="initial"
          animate="animate"
          className={css({
            position: 'absolute',
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(170,59,255,0.2) 0%, transparent 70%)',
            top: '0%',
            left: '50%',
            transform: 'translateX(-50%)',
          })}
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
            transition: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 },
          }}
          className={css({
            position: 'absolute',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(192,132,252,0.15) 0%, transparent 70%)',
            bottom: '10%',
            right: '0%',
          })}
        />
        <motion.div
          animate={{
            scale: [0.9, 1.15, 0.9],
            opacity: [0.15, 0.4, 0.15],
            transition: { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 },
          }}
          className={css({
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
            top: '60%',
            left: '0%',
          })}
        />
      </div>

      <div className={container({ maxWidth: '900px', padding: '0 20px' })}>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className={css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6' })}
        >
          <motion.div variants={child}>
            <h1
              className={css({
                fontFamily: 'heading',
                fontSize: { base: 'h1-mobile', md: 'h1' },
                fontWeight: 700,
                letterSpacing: 'h1',
                lineHeight: '1.1',
                textAlign: 'center',
                m: 0,
                background: 'linear-gradient(135deg, #c084fc, #7c3aed, #6366f1)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
              })}
            >
              Luka Čulina
            </h1>
          </motion.div>

          <motion.div variants={child}>
            <p
              className={css({
                fontFamily: 'sans',
                fontSize: { base: '18px', md: '20px' },
                color: 'text',
                textAlign: 'center',
                maxWidth: '600px',
                lineHeight: '1.6',
                m: 0,
              })}
            >
              Master of Engineering in Information Technology · Full-Stack Developer
            </p>
          </motion.div>

          <motion.div variants={child}>
            <button
              onClick={() => scrollTo('projects')}
              className={css({
                fontFamily: 'sans',
                fontSize: 'body',
                fontWeight: 500,
                color: 'white',
                background: 'linear-gradient(135deg, #aa3bff, #7c3aed)',
                border: 'none',
                padding: '16px 36px',
                borderRadius: 'xl',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 0 25px rgba(170,59,255,0.35)',
                _hover: {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 0 50px rgba(170,59,255,0.6)',
                },
              })}
            >
              View My Work
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
