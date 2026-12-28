import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { caseStudies } from '../data/caseStudies';

export default function CaseStudiesPreview() {
  return (
    <section className="bg-black text-white px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal duration={800}>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
            <div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-normal max-w-2xl"
                style={{ letterSpacing: '-0.03em' }}
              >
                Resultados que se miden en tu línea de producción.
              </h2>
            </div>
            <Link
              to="/proyectos"
              className="shrink-0 inline-flex items-center gap-2 panel border border-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 hover:bg-white hover:text-black"
            >
              Ver todos los proyectos
            </Link>
          </div>
        </Reveal>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {caseStudies.map((item) => (
            <li key={item.id} className="grid gap-3 py-8 md:grid-cols-[1fr_16rem] md:gap-10">
              <div>
                <h3 className="text-xl font-medium">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{item.sector}</p>
                <p className="mt-3 text-gray-300">{item.description}</p>
              </div>
              <div className="md:text-right">
                <div className="text-2xl">{item.result}</div>
                <span className="text-sm text-gray-500">{item.client}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
