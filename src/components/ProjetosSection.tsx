import AnimateOnScroll from "./AnimateOnScroll";

const projects = [
  { icon: "🚀", tag: "Plataforma", title: "RSC Academy", desc: "Plataforma educacional completa com cursos, trilhas de aprendizagem e recursos interativos." },
  { icon: "🎮", tag: "Gamificação", title: "Quiz Gamificado", desc: "Sistema de avaliação gamificada com pontuação, ranking e feedback instantâneo." },
  { icon: "📊", tag: "Matemática", title: "Visor Cartesiano Interativo", desc: "Ferramenta de visualização matemática interativa para ensino de geometria analítica." },
  { icon: "🤖", tag: "IA", title: "PiBotGPT IA", desc: "Chatbot educacional com Inteligência Artificial para suporte ao aprendizado personalizado." },
];

const ProjetosSection = () => (
  <section id="projetos" className="py-20 px-4 bg-secondary/50">
    <div className="container">
      <AnimateOnScroll className="text-center mb-12">
        <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Portfólio</span>
        <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">Projetos Educacionais</h2>
        <p className="text-muted-foreground max-w-[600px] mx-auto mt-3 text-[0.95rem]">
          Soluções inovadoras que integram tecnologia e educação para transformar a experiência de aprendizagem.
        </p>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <AnimateOnScroll key={p.title}>
            <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/30 hover:shadow-[0_0_30px_hsla(40,65%,55%,0.1)] transition-all h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  {p.icon}
                </div>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {p.tag}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default ProjetosSection;
