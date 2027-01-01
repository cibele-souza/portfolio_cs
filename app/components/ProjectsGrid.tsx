import { useState } from 'react';
import { projects } from '../data/projects';
import { Container } from './Container';
import { ProjectTile } from './ProjectTile';

export function ProjectsGrid() {
   const [visibleCount, setVisibleCount] = useState(4);

   return (
      <section
         id="projets"
         className="scroll-mt-20 border-b border-muted/60 pt-12 pb-6"
      >
         {' '}
         <Container className="mb-8">
            <h2 className="font-title text-4xl">Projets</h2>
            <p className="mt-4 text-lg">
               Lorem ipsum dolor sit amet consectetur. Vitae vitae id vitae id
               commodo arcu fames.
            </p>
         </Container>
         <ul className="grid md:grid-cols-2">
            {projects.map((project, index) => (
               <li key={project.slug} hidden={index >= visibleCount}>
                  <ProjectTile project={project} />
               </li>
            ))}
         </ul>
         {visibleCount < projects.length && (
            <button
               type="button"
               onClick={() => setVisibleCount((count) => count + 2)}
               className="mx-auto mt-4 flex cursor-pointer items-center gap-3 p-2 text-muted hover:text-primary"
            >
               Voir plus de projets
               <span aria-hidden="true">⌄</span>
            </button>
         )}
      </section>
   );
}
