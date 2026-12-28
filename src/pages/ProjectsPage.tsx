import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { caseStudies } from '../data/caseStudies';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ProjectsPage() {
  useDocumentMeta({
    title: 'Proyectos y Casos de Éxito',
    description:
      'Conoce los proyectos de manufactura y automatización que NEXOR Industrial ha entregado para empresas automotrices, de salud, empaque y logística.',
    path: '/proyectos',
  });

  return (
    <>
      <PageHeader />

      <section className="bg-black text-white px-6 pt-16 pb-24 md:px-12 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-normal mb-4 max-w-3xl"
              style={{ letterSpacing: '-0.04em' }}
            >
              Proyectos entregados, resultados medibles.
            </h1>
            <p className="text-base md:text-lg text-gray-300 max-w-2xl mb-16">
              Una muestra de cómo trabajamos con empresas industriales para resolver problemas reales de
              producción.
            </p>
          </Reveal>

          <ul className="divide-y divide-white/10 border-y border-white/10">
          {caseStudies.map((item) => (
            <li key={item.id} className="grid gap-3 py-8 md:grid-cols-[1fr_16rem] md:gap-10">
              <div>
                <h2 className="text-xl font-medium">{item.title}</h2>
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

      <CTASection
        title="¿Tu proyecto es el siguiente caso de éxito?"
        description="Cuéntanos tu reto de producción y te ayudamos a resolverlo."
      />
    </>
  );
}
