import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteConfig, buildWhatsAppLink } from '../config/site';
import { solutions } from '../data/solutions';

const solutionLinks = solutions.map((solution) => ({
  label: solution.title,
  href: `/soluciones/${solution.slug}`,
}));

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Tecnología', href: '/calidad' },
  { label: 'Casos de Éxito', href: '/proyectos' },
  { label: 'Especificaciones', href: '/#especificaciones' },
  { label: 'Contacto', href: '/contacto' },
];

function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const socialLinks = [
  { label: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61591900231802' },
  { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/vanguard.devsec' },
  { label: 'TikTok', icon: TikTok, href: 'https://www.tiktok.com/@vanguarddevsec' },
  { label: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@vanguarddevsec' },
  { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/vanguarddevsec' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-white/10 px-6 py-16 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
          <div>
            <Link to="/" className="text-xl font-bold tracking-tight">
              {siteConfig.name}
            </Link>
            <p className="text-sm text-gray-400 mt-3 max-w-xs">
              Hardware biónico inteligente y soluciones de alta ingeniería diseñadas para empresas que exigen
              precisión.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center h-9 w-9 rounded-full border border-white/15 text-gray-300 hover:text-white hover:border-white/40 transition-colors duration-200"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400">Soluciones</span>
            <ul className="mt-4 space-y-3">
              {solutionLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400">Navegación</span>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400">Contacto</span>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gray-400" strokeWidth={1.5} />
                <span className="text-sm text-gray-400">Ciudad de México.</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-gray-400" strokeWidth={1.5} />
                <a
                  href={buildWhatsAppLink('Hola, quiero pedir una cita con NEXOR Industrial.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Pide una cita
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-gray-400" strokeWidth={1.5} />
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-gray-400" strokeWidth={1.5} />
                <span className="text-sm text-gray-400">Solicita cotización B2B</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800">
          <p className="text-center text-[11px] uppercase tracking-widest text-gray-400">
            © {year} {siteConfig.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
