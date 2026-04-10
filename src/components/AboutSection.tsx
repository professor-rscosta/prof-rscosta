import AnimateOnScroll from "./AnimateOnScroll";

const stats = [
  { value: "15+", label: "Anos de Experiência" },
  { value: "500+", label: "Alunos Formados" },
  { value: "30+", label: "Projetos Realizados" },
];

const areas = [
  { icon: "📚", title: "Educação Digital", desc: "Metodologias ativas e recursos digitais para aprendizagem significativa." },
  { icon: "💻", title: "Tecnologia da Informação", desc: "Desenvolvimento de sistemas e soluções tecnológicas para educação." },
  { icon: "🎓", title: "Ensino Profissional", desc: "Formação técnica e profissionalizante com foco em TI." },
  { icon: "👥", title: "Formação Docente", desc: "Capacitação de professores para uso de tecnologias educacionais." },
];

const AboutSection = () => (
  <section id="sobre" className="py-20 px-4">
    <div className="container">
      <AnimateOnScroll className="text-center mb-12">
        <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Sobre Mim</span>
        <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">Conheça Minha Trajetória</h2>
      </AnimateOnScroll>

      <div className="grid md:grid-cols-2 gap-12 mb-12">
        <AnimateOnScroll className="flex flex-col gap-5">
          <p className="leading-relaxed">
            <strong className="text-primary">Prof. Me. Ramon Santos Costa</strong>, com mais de 15 anos de experiência na área de Educação e Tecnologia. Mestre em Educação em Ciências e Matemática pela UESC (2025) e graduado em Análise e Desenvolvimento de Sistemas.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Especialista em EaD e Tecnologias Educacionais, Redes de Computadores, Docência na Educação Profissional e Marketing Digital. Minha missão é transformar a educação através da tecnologia, criando experiências de aprendizagem significativas que preparam os alunos para os desafios do século XXI.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Atuando em instituições como SENAI, UESC, UNIME e na rede estadual de Educação Profissional, construí uma trajetória marcada pela integração criativa entre pedagogia e tecnologia educacional, com foco em ensino, pesquisa e extensão.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll className="grid grid-cols-3 gap-6 items-center">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <span className="font-display text-4xl font-bold text-primary block">{s.value}</span>
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </AnimateOnScroll>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {areas.map((a) => (
          <AnimateOnScroll key={a.title}>
            <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 hover:shadow-[0_0_30px_hsla(40,65%,55%,0.1)] transition-all">
              <div className="text-3xl mb-3">{a.icon}</div>
              <h3 className="font-display text-lg font-semibold mb-2">{a.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
