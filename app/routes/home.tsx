import type { Route } from './+types/home';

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
      <main className="p-8">
         <h1 className="text-4xl">Portfolio title in Fraunces</h1>
         <p className="mt-2 text-muted">A paragraph in Noto Sans.</p>

         <ul className="mt-8 flex flex-wrap gap-4">
            {colors.map((color) => (
               <li key={color} className="text-sm">
                  <div
                     className={`${color} size-24 rounded border border-muted`}
                  />
                  {color}
               </li>
            ))}
         </ul>
      </main>
   );
}
