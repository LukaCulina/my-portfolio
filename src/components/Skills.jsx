import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';
import { container, vstack } from '../../styled-system/patterns';

const skillCategories = [
  {
    name: 'Frontend',
    skills: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Panda CSS', 'Framer Motion'],
  },
  {
    name: 'Backend',
    skills: ['Java', 'Spring Boot', 'Python', 'REST API', 'PostgreSQL'],
  },
  {
    name: 'Tools & Practices',
    skills: ['Git', 'Docker', 'CI/CD', 'Linux', 'SEO', 'QA Testing'],
  },
  {
    name: 'Other',
    skills: ['JavaFX', 'Web Maintenance', 'Platform Management', 'Agile'],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 12 },
  },
};

function Skills() {
  return (
    <section
      id="skills"
      className={css({
        py: { base: '48px', md: '72px' },
        position: 'relative',
      })}
    >
      <div className={container({ maxWidth: '1126px', padding: '0 20px' })}>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className={vstack({ gap: '8' })}
        >
          <motion.h2
            variants={cardVariants}
            className={css({
              fontFamily: 'heading',
              fontSize: { base: 'h2-mobile', md: 'h2' },
              fontWeight: 500,
              color: 'text-h',
              letterSpacing: 'h2',
              m: 0,
            })}
          >
            Skills
          </motion.h2>

          <motion.div
            variants={containerVariants}
            className={css({
              display: 'grid',
              gridTemplateColumns: { base: '1fr', md: 'repeat(2, 1fr)' },
              gap: { base: '4', md: '6' },
              width: '100%',
            })}
          >
            {skillCategories.map((cat) => (
              <motion.div
                key={cat.name}
                variants={cardVariants}
                className={css({
                  background: 'rgba(22, 23, 29, 0.5)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid token(colors.border)',
                  borderRadius: 'xl',
                  padding: { base: '20px', md: '24px' },
                  transition: 'all 0.3s ease',
                  _hover: {
                    borderColor: 'accent-border',
                    boxShadow: '0 0 30px rgba(170,59,255,0.1)',
                    transform: 'translateY(-2px)',
                  },
                })}
              >
                <h3
                  className={css({
                    fontFamily: 'heading',
                    fontSize: '18px',
                    fontWeight: 500,
                    color: 'accent',
                    m: 0,
                    mb: '4',
                  })}
                >
                  {cat.name}
                </h3>
                <motion.div
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.05 } },
                  }}
                  className={css({
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '2',
                  })}
                >
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={tagVariants}
                      className={css({
                        fontSize: '14px',
                        fontFamily: 'mono',
                        color: 'text',
                        background: 'rgba(22, 23, 29, 0.6)',
                        border: '1px solid token(colors.border)',
                        padding: '6px 16px',
                        borderRadius: 'lg',
                        lineHeight: '1.4',
                        transition: 'all 0.2s ease',
                        _hover: {
                          color: 'accent',
                          borderColor: 'accent-border',
                          background: 'accent-bg',
                          transform: 'scale(1.05)',
                        },
                      })}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
