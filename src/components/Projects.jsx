import { motion } from 'framer-motion';
import { css } from '../../styled-system/css';
import { container, vstack } from '../../styled-system/patterns';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'Trek Trip',
    description: 'Full-stack web application with a React front-end and a Spring Boot RESTful API back-end.',
    tags: ['React', 'Spring Boot', 'REST API', 'PostgreSQL'],
  },
  {
    title: 'FilmStar',
    description: 'Responsive React application with external API integration for movie data.',
    tags: ['React', 'API Integration', 'Responsive Design'],
  },
  {
    title: 'Tech4Society',
    description: 'Erasmus+ project focusing on digital collaboration and large language models.',
    tags: ['Erasmus+', 'LLMs', 'Digital Collaboration'],
  },
  {
    title: 'Terraforming Mars',
    description: 'Desktop application built in JavaFX, based on the popular board game.',
    tags: ['JavaFX', 'Game Development', 'Desktop'],
  },
  {
    title: 'JS Mini-Games',
    description: 'Pomodoro application and classic Snake game built in Vanilla JavaScript.',
    tags: ['Vanilla JS', 'Game Development', 'DOM'],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

function Projects() {
  return (
    <section
      id="projects"
      className={css({
        py: { base: '48px', md: '72px' },
        position: 'relative',
      })}
    >
      <div className={container({ maxWidth: '1126px', padding: '0 20px' })}>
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
            Projects
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className={css({
              display: 'grid',
              gridTemplateColumns: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: { base: '5', md: '6', lg: '8' },
              width: '100%',
            })}
          >
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: 'spring', stiffness: 120, damping: 14 },
                  },
                }}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
