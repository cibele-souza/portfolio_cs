import { Link } from 'react-router';
import type { Project } from '../data/projects';

const backgrounds: Record<Project['color'], string> = {
   'accent-light': 'bg-accent-light',
   'primary-light': 'bg-primary-light',
   secondary: 'bg-secondary',
};

export function ProjectTile({ project }: { project: Project }) {
   const imageSize =
      project.images.length === 1
         ? 'w-full max-w-72 md:max-w-sm aspect-13/9'
         : 'w-1/2 max-w-32 md:max-w-44 aspect-2/3';

   return (
      <Link
         to={`/projects/${project.slug}`}
         className={`group flex h-full flex-col items-center justify-center gap-5 px-7 py-8 md:px-5 focus-visible:outline-2 focus-visible:-outline-offset-4 ${backgrounds[project.color]}`}
      >
         <div className="flex w-full justify-center gap-6 md:gap-12">
            {project.images.map((image, index) => (
               <img
                  key={index}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`object-cover ${imageSize}`}
               />
            ))}
         </div>
         <span className="underline underline-offset-4 group-hover:no-underline">
            {project.title}
         </span>
      </Link>
   );
}
