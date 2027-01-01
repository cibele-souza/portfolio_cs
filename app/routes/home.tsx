import type { Route } from './+types/home';
import { Container } from '~/components/Container';
import { Hero } from '../components/Hero';

const colors = [
   'bg-background',
   'bg-foreground',
   'bg-secondary',
   'bg-accent',
   'bg-accent-light',
   'bg-muted',
   'bg-tint',
   'bg-primary',
   'bg-primary-hover',
];

export function meta({}: Route.MetaArgs) {
   return [
      { title: 'Portfolio' },
      { name: 'description', content: 'My portfolio and projects.' },
   ];
}

export default function Home() {
   return (
      <main>
         <Hero />
         <section
            id="projets"
            className="min-h-screen scroll-mt-20 bg-tint py-20"
         >
            <Container>Projets</Container>
         </section>
         <section id="qui-suis-je" className="min-h-screen scroll-mt-20 py-20">
            <Container>Qui suis-je ?</Container>
         </section>
         <section
            id="contact"
            className="min-h-screen scroll-mt-20 bg-accent-light py-20"
         >
            <Container>Contact</Container>
         </section>
      </main>
   );
}
