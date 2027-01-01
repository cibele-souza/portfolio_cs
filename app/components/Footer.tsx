import { Link } from 'react-router';
import { Container } from './Container';

export function Footer() {
   return (
      <footer className="bg-background text-sm text-muted">
         <Container className="flex min-h-20 flex-wrap content-center items-center justify-between gap-x-6">
            <p>© 2027 Cibele Souza</p>
            <Link
               to="/mentions-legales"
               className="underline underline-offset-4 hover:text-primary"
            >
               Mentions légales
            </Link>
         </Container>
      </footer>
   );
}
