import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';
import { container, vstack } from '../../styled-system/patterns';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
};

function About() {
  return (
    <section
      id="about"
      className={css({
        py: { base: '48px', md: '72px' },
        position: 'relative',
      })}
    >
      <div className={container({ maxWidth: '800px', padding: '0 20px' })}>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
          className={vstack({ gap: '6' })}
        >
          <motion.h2
            variants={fadeUp}
            className={css({
              fontFamily: 'heading',
              fontSize: { base: 'h2-mobile', md: 'h2' },
              fontWeight: 500,
              color: 'text-h',
              letterSpacing: 'h2',
              m: 0,
            })}
          >
            About Me
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className={css({
              fontFamily: 'sans',
              fontSize: 'body',
              color: 'text',
              lineHeight: '1.75',
              textAlign: 'center',
              maxWidth: '650px',
              m: 0,
            })}
          >
            I am a versatile and responsible IT professional who thrives in collaborative
            environments. With a strong passion for continuous learning, I enjoy tackling
            complex challenges and building solutions that make a difference. Whether working
            independently or as part of a team, I bring dedication, adaptability, and a
            problem-solving mindset to every project.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
