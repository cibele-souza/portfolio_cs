import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Container } from './Container';

const links = [
   { label: 'Projets', to: '/#projets' },
   { label: 'Qui suis-je', to: '/#qui-suis-je' },
   { label: 'Me contacter', to: '/#contact' },
];

export function Header() {
   const [isOpen, setIsOpen] = useState(false);
   const buttonRef = useRef<HTMLButtonElement>(null);
   const closeMenu = () => setIsOpen(false);

   useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (event: KeyboardEvent) => {
         if (event.key === 'Escape') {
            setIsOpen(false);
            buttonRef.current?.focus();
         }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
   }, [isOpen]);

   return (
      <header className="sticky top-0 z-10 bg-background text-foreground">
         <Container className="flex h-20 items-center justify-between">
            <Link to="/" onClick={closeMenu} className="font-title text-[2rem]">
               Cibele Souza
            </Link>

            <button
               ref={buttonRef}
               type="button"
               onClick={() => setIsOpen(!isOpen)}
               aria-expanded={isOpen}
               aria-controls="main-menu"
               aria-label="Menu"
               className="-mr-2 cursor-pointer p-2 md:hidden"
            >
               <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
               >
                  <path
                     d={
                        isOpen
                           ? 'M6 6l12 12M18 6L6 18'
                           : 'M4 6h16M4 12h16M4 18h16'
                     }
                  />
               </svg>
            </button>

            <nav
               id="main-menu"
               aria-label="Navigation principale"
               className={`${isOpen ? 'block' : 'hidden'} absolute top-full right-0 rounded-bl-lg bg-background px-5 pt-2 pb-6 shadow-md md:static md:block md:bg-transparent md:p-0 md:shadow-none`}
            >
               <ul className="flex flex-col items-end gap-4 text-base md:flex-row md:gap-16">
                  {links.map((link) => (
                     <li key={link.to}>
                        <Link
                           to={link.to}
                           onClick={closeMenu}
                           className="block py-1 underline underline-offset-4 hover:text-primary"
                        >
                           {link.label}
                        </Link>
                     </li>
                  ))}
               </ul>
            </nav>
         </Container>
      </header>
   );
}
