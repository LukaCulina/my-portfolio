import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';

function ProjectCard({ title, description, tags }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -8 }}
      transition={{ type: 'spring', stiffness: 250, damping: 15 }}
      className={css({
        background: 'rgba(22, 23, 29, 0.6)',
        backdropFilter: 'blur(16px)',
        border: '1px solid token(colors.border)',
        borderRadius: 'xl',
        padding: { base: '24px', md: '28px' },
        cursor: 'default',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        _hover: {
          borderColor: 'accent-border',
          boxShadow: '0 0 50px rgba(170,59,255,0.2), 0 12px 40px rgba(0,0,0,0.4)',
        },
      })}
    >
      <h3
        className={css({
          fontFamily: 'heading',
          fontSize: '20px',
          fontWeight: 500,
          color: 'text-h',
          m: 0,
          mb: '3',
        })}
      >
        {title}
      </h3>

      <p
        className={css({
          fontFamily: 'sans',
          fontSize: 'body',
          color: 'text',
          lineHeight: '1.65',
          m: 0,
          mb: '5',
          flex: 1,
        })}
      >
        {description}
      </p>

      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2',
        })}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className={css({
              fontSize: '12px',
              fontFamily: 'mono',
              color: 'accent',
              background: 'accent-bg',
              padding: '6px 14px',
              borderRadius: 'lg',
              lineHeight: '1.5',
            })}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default ProjectCard;
