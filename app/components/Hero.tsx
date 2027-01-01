import { Container } from './Container';

export function Hero() {
   return (
      <section className="bg-linear-to-r from-secondary to-secondary/30">
         <Container className="grid gap-x-6 gap-y-10 pt-10 lg:grid-cols-12 lg:pt-0">
            <div className="lg:col-span-8 lg:py-10">
               <h1 className="font-title text-5xl">Cibele Souza</h1>

               <div className="mt-8 max-w-200 space-y-8 text-lg">
                  <p>
                     Ingénieure devenue développeuse, je crée des solutions
                     numériques qui simplifient l’organisation des indépendants
                     et des petites entreprises, et le quotidien des
                     particuliers.
                  </p>
                  <p>
                     Lorem ipsum dolor sit amet consectetur. Tellus consequat
                     sem scelerisque sed urna. Quam pharetra aliquet non sit
                     etiam. Egestas vel interdum velit ut gravida ornare amet.
                     Velit fames arcu faucibus ultrices hac a. Mauris lectus
                     amet sodales risus risus.
                  </p>
               </div>
            </div>

            <img
               src="/images/hero-placeholder.svg"
               alt="Portrait de Cibele Souza"
               width={410}
               height={600}
               className="mx-auto w-full max-w-sm self-end lg:col-span-4 lg:h-100 lg:max-w-none lg:object-cover"
            />
         </Container>
      </section>
   );
}
