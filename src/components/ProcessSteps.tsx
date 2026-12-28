import Reveal from './Reveal';
import type { ProcessStep } from '../data/solutions';

interface ProcessStepsProps {
  steps: ProcessStep[];
  title?: string;
}

export default function ProcessSteps({ steps, title = 'Cómo trabajamos contigo' }: ProcessStepsProps) {
  return (
    <div>
      <Reveal>
        <h2 className="text-2xl md:text-3xl font-medium mb-8" style={{ letterSpacing: '-0.02em' }}>
          {title}
        </h2>
      </Reveal>
      <ol className="max-w-3xl list-decimal divide-y divide-white/10 pl-6 marker:text-xl marker:text-gray-500">
        {steps.map((step) => (
          <li key={step.title} className="py-5 pl-3">
            <h3 className="text-base font-medium mb-1">{step.title}</h3>
            <p className="text-gray-400">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
