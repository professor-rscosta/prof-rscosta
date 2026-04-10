import { Instagram, Globe, ExternalLink } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 px-4 text-center">
    <p className="font-display text-xl font-bold mb-2">Prof. Me. Ramon Santos Costa</p>
    <p className="text-muted-foreground text-sm mb-6">Educação · Tecnologia · Inovação</p>
    <div className="flex justify-center gap-5 mb-6">
      <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
        <Instagram size={20} />
      </a>
      <a href="#" aria-label="WhatsApp" className="text-muted-foreground hover:text-primary transition-colors">
        {/* WhatsApp icon (lucide doesn't have it, using inline svg) */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      </a>
      <a href="#" aria-label="Site" className="text-muted-foreground hover:text-primary transition-colors">
        <Globe size={20} />
      </a>
      <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
        <ExternalLink size={20} />
      </a>
    </div>
    <p className="text-muted-foreground/50 text-xs">
      © {new Date().getFullYear()} Prof. Me. Ramon Santos Costa. Todos os direitos reservados.
    </p>
  </footer>
);

export default Footer;
