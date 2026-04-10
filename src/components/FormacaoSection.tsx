import AnimateOnScroll from "./AnimateOnScroll";

const items = [
  { year: "2025", title: "Mestrado em Educação em Ciências e Matemática", institution: "UESC — Universidade Estadual de Santa Cruz", desc: "Pesquisa em Inteligência Artificial aplicada à Educação, com foco em personalização do ensino." },
  { year: "—", title: "Esp. em EaD e Tecnologias Educacionais", desc: "Formação avançada em educação a distância e ambientes virtuais de aprendizagem." },
  { year: "—", title: "Esp. em Redes de Computadores", desc: "Infraestrutura e administração de redes com foco em ambientes educacionais." },
  { year: "—", title: "Esp. em Docência na Educação Profissional", desc: "Prática docente voltada ao ensino técnico e profissionalizante." },
  { year: "—", title: "Esp. em Marketing Digital", desc: "Estratégias digitais aplicadas à educação e comunicação institucional." },
  { year: "—", title: "Graduação em Análise e Desenvolvimento de Sistemas", desc: "Formação em desenvolvimento de software, banco de dados e sistemas computacionais." },
];

const FormacaoSection = () => (
  <section id="formacao" className="py-20 px-4 bg-secondary/50">
    <div className="max-w-[900px] mx-auto">
      <AnimateOnScroll className="text-center mb-16">
        <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Formação</span>
        <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">Qualificações Acadêmicas</h2>
      </AnimateOnScroll>

      <div className="relative">
        {/* Center timeline line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-primary/20" />

        {items.map((item, i) => {
          const isLeft = i % 2 === 1;
          return (
            <AnimateOnScroll key={i} className="relative mb-16 last:mb-0">
              {/* Dot on center line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 w-3 h-3 bg-primary rounded-full border-[3px] border-background z-10" />

              {/* Card */}
              <div className={`w-[calc(50%-2rem)] ${isLeft ? "mr-auto" : "ml-auto"}`}>
                <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 hover:shadow-[0_0_30px_hsla(40,65%,55%,0.08)] transition-all">
                  <span className="inline-block text-xs font-bold text-primary-foreground bg-primary px-3 py-1 rounded-full mb-3">
                    {item.year}
                  </span>
                  <h3 className="font-display text-base font-bold">{item.title}</h3>
                  {item.institution && (
                    <p className="text-primary/70 text-sm mt-1 font-semibold">{item.institution}</p>
                  )}
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </AnimateOnScroll>
          );
        })}
      </div>
    </div>
  </section>
);

export default FormacaoSection;
