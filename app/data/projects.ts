export type Project = {
   slug: string;
   title: string;
   color: 'accent-light' | 'primary-light' | 'secondary';
   images: { src: string; alt: string }[];
};

const wide = { src: '/images/project-wide.svg', alt: 'Aperçu du projet' };
const tall = { src: '/images/project-tall.svg', alt: 'Aperçu du projet' };

function placeholder(
   id: number,
   color: Project['color'],
   images: Project['images'],
): Project {
   return { slug: `projet-${id}`, title: `Projet ${id}`, color, images };
}

export const projects: Project[] = [
   placeholder(1, 'accent-light', [wide]),
   placeholder(2, 'primary-light', [tall, tall]),
   placeholder(3, 'secondary', [tall, tall]),
   placeholder(4, 'accent-light', [wide]),
   placeholder(5, 'secondary', [wide]),
   placeholder(6, 'accent-light', [tall, tall]),
   placeholder(7, 'accent-light', [wide]),
   placeholder(8, 'primary-light', [tall, tall]),
];
