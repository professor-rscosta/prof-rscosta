import { ChevronDown } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220,30%,12%)] to-[hsl(220,25%,6%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,hsla(40,65%,55%,0.05),transparent_70%)]" />

    <div className="relative z-10 container grid md:grid-cols-2 gap-12 items-center py-20">
      <AnimateOnScroll>
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
          Prof. Me. · Educação &amp; Tecnologia
        </p>
        <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.95] mb-6">
          <span>Ramon</span>
          <br />
          <span className="text-gradient-gold">Santos Costa</span>
        </h1>
        <p className="text-primary font-display text-xl italic mb-6">
          Transformando Educação Através da Inovação
        </p>
        <p className="text-muted-foreground max-w-[480px] mb-8 leading-relaxed">
          Formando mentes para o futuro com excelência acadêmica, metodologias ativas e paixão pelo ensino mediado pela tecnologia.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Explorar Conteúdos
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-primary/30 text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors"
          >
            Contato
          </a>
        </div>
      </AnimateOnScroll>

      {/* Profile Photo */}
      <AnimateOnScroll className="hidden md:flex items-center justify-center">
        <div className="relative">
          {/* Outer glow ring */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-primary/40 to-transparent blur-md opacity-60" />

          {/* Gold decorative ring */}
          <div className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-primary/80 via-primary/20 to-primary/60" />

          {/* Photo container */}
          <div className="relative w-[300px] h-[300px] rounded-full overflow-hidden border-2 border-primary/30 shadow-[0_0_60px_hsla(40,65%,55%,0.25)]">
            <img
              src="/perfil-rscosta.png"
              alt="Prof. Me. Ramon Santos Costa"
              className="w-full h-full object-cover object-top scale-110"
            />
            {/* Subtle overlay for blending */}
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,25%,6%)]/30 via-transparent to-transparent" />
          </div>

          {/* Floating badge — bottom left */}
          <div className="absolute -bottom-3 -left-4 bg-card border border-primary/30 rounded-xl px-4 py-2 shadow-lg backdrop-blur-sm">
            <p className="text-primary font-bold text-sm">15+ Anos</p>
            <p className="text-muted-foreground text-[11px]">de Experiência</p>
          </div>

          {/* Floating badge — top right */}
          <div className="absolute -top-3 -right-4 bg-card border border-primary/30 rounded-xl px-4 py-2 shadow-lg backdrop-blur-sm">
            <p className="text-primary font-bold text-sm">500+</p>
            <p className="text-muted-foreground text-[11px]">Alunos Formados</p>
          </div>
        </div>
      </AnimateOnScroll>
    </div>

    <a
      href="#sobre"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary/50 animate-bounce z-10"
      aria-label="Rolar para baixo"
    >
      <ChevronDown size={28} />
    </a>
  </section>
);

export default HeroSection;
