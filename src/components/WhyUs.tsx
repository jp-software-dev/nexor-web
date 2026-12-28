import { Gauge, ShieldCheck, Truck, Wrench } from 'lucide-react';
import Reveal from './Reveal';

const reasons = [
  {
    icon: Gauge,
    title: 'Capacidad instalada real',
    description: 'Maquinaria propia y personal certificado, sin subcontratar tu producción crítica.',
  },
  {
    icon: ShieldCheck,
    title: 'Calidad verificable',
    description: 'Control dimensional y trazabilidad de material en cada lote entregado.',
  },
  {
    icon: Truck,
    title: 'Cumplimiento de plazos',
    description: '99.2% de entregas dentro del plazo comprometido en los últimos 24 meses.',
  },
  {
    icon: Wrench,
    title: 'Soporte técnico continuo',
    description: 'Acompañamiento post-entrega y mantenimiento para tu línea de producción.',
  },
];

export default function WhyUs() {
  return (
    <section className="bg-black text-white px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal duration={800}>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-normal mb-16 max-w-2xl"
            style={{ letterSpacing: '-0.03em' }}
          >
            Un socio de manufactura, no solo un proveedor.
          </h2>
        </Reveal>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {reasons.map((reason) => (
            <li key={reason.title} className="flex flex-col gap-2 py-6 md:flex-row md:items-center md:gap-8">
              <reason.icon className="h-6 w-6 shrink-0 text-white" />
              <h3 className="text-lg font-medium md:w-72">{reason.title}</h3>
              <p className="text-gray-400 md:flex-1">{reason.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
