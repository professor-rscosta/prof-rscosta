import AnimateOnScroll from "./AnimateOnScroll";

const experiences = [
  { title: "Professor de TI", org: "SENAI", desc: "Formação técnica em Tecnologia da Informação para alunos do ensino profissionalizante." },
  { title: "Professor", org: "UNIME", desc: "Docência em disciplinas de tecnologia no ensino superior." },
  { title: "Professor — Educação Profissional", org: "Rede Estadual da Bahia", desc: "Atuação como professor de cursos técnicos na rede pública estadual." },
  { title: "Instrutor Interno", org: "UESC", desc: "Capacitação de equipes internas em tecnologias educacionais." },
  { title: "Professor Conteudista", org: "UAB/UESC", desc: "Produção de materiais didáticos para cursos a distância da Universidade Aberta do Brasil." },
  { title: "Coordenador de Projetos", org: "Projetos Educacionais", desc: "Coordenação de projetos inovadores integrando tecnologia e educação." },
];

const ExperienciaSection = () => (
  <section id="experiencia" className="py-20 px-4">
    <div className="container">
      <AnimateOnScroll className="text-center mb-12">
        <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Experiência</span>
        <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">Trajetória Profissional</h2>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiences.map((exp) => (
          <AnimateOnScroll key={exp.title + exp.org}>
            <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors h-full">
              <div className="text-2xl mb-3">💼</div>
              <h3 className="font-display text-lg font-bold mb-1">{exp.title}</h3>
              <p className="text-primary text-sm font-semibold mb-3">{exp.org}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienciaSection;
