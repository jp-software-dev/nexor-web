import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Reveal from './Reveal';
import { solutions } from '../data/solutions';

interface SolutionsOverviewProps {
  showHeading?: boolean;
}

export default function SolutionsOverview({ showHeading = true }: SolutionsOverviewProps) {
  return (
    <section id="soluciones" className="bg-black text-white px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {showHeading && (
          <Reveal duration={800}>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-normal mb-4 max-w-2xl"
              style={{ letterSpacing: '-0.03em' }}
            >
              Capacidad de manufactura para cada etapa de tu proceso.
            </h2>
            <p className="text-base md:text-lg text-gray-300 max-w-xl mb-16">
              Cuatro líneas de negocio integradas, para que no tengas que coordinar múltiples proveedores.
            </p>
          </Reveal>
        )}

        <div className="divide-y divide-white/10">
          {[...solutions].sort((a, b) => Number(Boolean(b.highlighted)) - Number(Boolean(a.highlighted))).map((solution) => (
            <article
              key={solution.id}
              className={
                solution.highlighted
                  ? 'panel rounded-2xl p-8 md:p-12 mb-6'
                  : 'grid gap-4 py-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10'
              }
            >
              <div>
                <h3 className={solution.highlighted ? 'text-2xl md:text-3xl font-medium mb-2' : 'text-xl font-medium mb-1'}>
                  {solution.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{solution.category}</p>
                <p className="text-gray-300 max-w-2xl">{solution.shortDescription}</p>
                {solution.highlighted && (
                  <ul className="mt-6 space-y-3">
                    {solution.capabilities.slice(0, 3).map((capability) => (
                      <li key={capability} className="flex items-start gap-3 text-sm text-gray-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <Link
                to={`/soluciones/${solution.slug}`}
                className={`w-fit rounded-lg px-6 py-3 font-medium transition-colors duration-200 ${
                  solution.highlighted
                    ? 'mt-8 inline-block bg-white text-black hover:bg-gray-200'
                    : 'border border-white/25 text-white hover:bg-white hover:text-black'
                }`}
              >
                Conocer solución
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
