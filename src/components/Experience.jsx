import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';
import { container, vstack } from '../../styled-system/patterns';

const experiences = [
  {
    role: 'Platform Build Specialist',
    company: 'Pliva Hrvatska',
    period: 'Current',
    description:
      'Responsible for web maintenance, quality assurance, and SEO optimization. Managing and improving digital platforms to ensure peak performance and user experience.',
    tags: ['Web Maintenance', 'QA', 'SEO', 'Platform Management'],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className={css({
        py: { base: '48px', md: '72px' },
        position: 'relative',
      })}
    >
      <div className={container({ maxWidth: '800px', padding: '0 20px' })}>
        <div className={vstack({ gap: '8' })}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className={css({
              fontFamily: 'heading',
              fontSize: { base: 'h2-mobile', md: 'h2' },
              fontWeight: 500,
              color: 'text-h',
              letterSpacing: 'h2',
              m: 0,
            })}
          >
            Experience
          </motion.h2>

          <div
            className={css({
              position: 'relative',
              width: '100%',
              pl: { base: '28px', md: '36px' },
              _before: {
                content: '""',
                position: 'absolute',
                left: { base: '7px', md: '9px' },
                top: 0,
                bottom: 0,
                width: '3px',
                borderRadius: 'full',
                background: 'linear-gradient(to bottom, token(colors.accent), token(colors.border))',
              },
            })}
          >
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ type: 'spring', stiffness: 150, damping: 15, delay: i * 0.15 }}
                className={css({
                  position: 'relative',
                  pb: '8',
                  _last: { pb: 0 },
                })}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
                  className={css({
                    position: 'absolute',
                    left: { base: '-10px', md: '-13px' },
                    top: '4px',
                    width: { base: '20px', md: '24px' },
                    height: { base: '20px', md: '24px' },
                    borderRadius: 'full',
                    background: 'linear-gradient(135deg, #aa3bff, #7c3aed)',
                    boxShadow: '0 0 20px rgba(170,59,255,0.5)',
                    zIndex: 1,
                  })}
                />

                <motion.div
                  className={css({
                    background: 'rgba(22, 23, 29, 0.6)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid token(colors.border)',
                    borderRadius: 'xl',
                    padding: { base: '20px', md: '28px' },
                    transition: 'all 0.3s ease',
                    _hover: {
                      borderColor: 'accent-border',
                      boxShadow: '0 0 40px rgba(170,59,255,0.15), 0 8px 32px rgba(0,0,0,0.3)',
                      transform: 'translateY(-3px)',
                    },
                  })}
                >
                  <div
                    className={css({
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'baseline',
                      gap: '3',
                      mb: '3',
                    })}
                  >
                    <h3
                      className={css({
                        fontFamily: 'heading',
                        fontSize: { base: '18px', md: '20px' },
                        fontWeight: 500,
                        color: 'text-h',
                        m: 0,
                      })}
                    >
                      {exp.role}
                    </h3>
                    <span
                      className={css({
                        fontSize: '14px',
                        color: 'accent',
                        fontFamily: 'mono',
                      })}
                    >
                      @ {exp.company}
                    </span>
                    <span
                      className={css({
                        fontSize: '13px',
                        color: 'text',
                        fontFamily: 'mono',
                        ml: 'auto',
                      })}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <p
                    className={css({
                      fontFamily: 'sans',
                      fontSize: 'body',
                      color: 'text',
                      lineHeight: '1.7',
                      m: 0,
                      mb: '4',
                    })}
                  >
                    {exp.description}
                  </p>

                  <div
                    className={css({
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '2',
                    })}
                  >
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className={css({
                          fontSize: '13px',
                          fontFamily: 'mono',
                          color: 'accent',
                          background: 'accent-bg',
                          padding: '6px 14px',
                          borderRadius: 'lg',
                        })}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
