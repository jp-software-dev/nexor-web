import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink } from '../config/site';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink('Hola, quiero cotizar un proyecto con NEXOR Industrial.')}
      target="_blank"
      rel="noopener noreferrer"
      className="wpp"
      aria-label="Escríbenos por WhatsApp"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
