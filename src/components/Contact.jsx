import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';
import { container } from '../../styled-system/patterns';

const linkVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 14, delay: i * 0.1 },
  }),
};

function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className={css({
        py: { base: '40px', md: '64px' },
        borderTop: '1px solid token(colors.border)',
        position: 'relative',
      })}
    >
      <div className={container({ maxWidth: '800px', padding: '0 20px' })}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          className={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6',
          })}
        >
          <div
            className={css({
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: { base: '3', md: '4' },
            })}
          >
            <motion.a
              custom={0}
              variants={linkVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              href="https://github.com/LukaCulina" target="_blank" rel="noopener noreferrer"
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '3',
                color: 'text',
                fontFamily: 'sans',
                fontSize: '15px',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: 'xl',
                background: 'social-bg',
                border: '1px solid token(colors.border)',
                transition: 'all 0.25s ease',
                _hover: {
                  color: 'accent',
                  borderColor: 'accent-border',
                  background: 'accent-bg',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 0 25px rgba(170,59,255,0.15)',
                },
              })}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </motion.a>

            <motion.a
              custom={1}
              variants={linkVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              href="mailto:luka.culina56@gmail.com"
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '3',
                color: 'text',
                fontFamily: 'sans',
                fontSize: '15px',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: 'xl',
                background: 'social-bg',
                border: '1px solid token(colors.border)',
                transition: 'all 0.25s ease',
                _hover: {
                  color: 'accent',
                  borderColor: 'accent-border',
                  background: 'accent-bg',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 0 25px rgba(170,59,255,0.15)',
                },
              })}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4L12 13 2 4" />
              </svg>
              luka.culina56@gmail.com
            </motion.a>

            <motion.a
              custom={2}
              variants={linkVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              href="tel:0998130523"
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '3',
                color: 'text',
                fontFamily: 'sans',
                fontSize: '15px',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: 'xl',
                background: 'social-bg',
                border: '1px solid token(colors.border)',
                transition: 'all 0.25s ease',
                _hover: {
                  color: 'accent',
                  borderColor: 'accent-border',
                  background: 'accent-bg',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 0 25px rgba(170,59,255,0.15)',
                },
              })}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              099 813 0523
            </motion.a>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className={css({
              fontFamily: 'sans',
              fontSize: '14px',
              color: 'text',
              m: 0,
              opacity: 0.6,
            })}
          >
            &copy; {year} Luka Čulina. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Contact;
