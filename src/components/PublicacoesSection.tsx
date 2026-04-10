import AnimateOnScroll from "./AnimateOnScroll";

const publications = [
  { tag: "IA", date: "2026", title: "O Futuro da Educação com Inteligência Artificial", desc: "Como a IA está revolucionando as metodologias de ensino e criando experiências personalizadas de aprendizagem." },
  { tag: "Formação", date: "2025", title: "Formação Docente para o Uso de Tecnologias Educacionais", desc: "Estratégias e desafios na capacitação de professores para integração de tecnologias digitais." },
  { tag: "Gamificação", date: "2025", title: "Gamificação na Sala de Aula: Resultados Práticos", desc: "Relato de experiência com gamificação em turmas do ensino fundamental e médio com resultados surpreendentes." },
  { tag: "Letramento", date: "2024", title: "Letramento Digital e Inclusão na Educação Profissional", desc: "Investigação sobre competências digitais essenciais para a educação profissional contemporânea." },
  { tag: "Tecnologia", date: "2024", title: "Tecnologias Educacionais e Metodologias Ativas", desc: "Análise da integração de ferramentas digitais com práticas pedagógicas inovadoras." },
  { tag: "EAD", date: "2023", title: "Design Instrucional para o Ensino Híbrido", desc: "Estratégias e ferramentas para criar conteúdos eficazes no modelo híbrido e engajar alunos remotos." },
];

const PublicacoesSection = () => (
  <section id="publicacoes" className="py-20 px-4">
    <div className="container">
      <AnimateOnScroll className="text-center mb-12">
        <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Produção Acadêmica</span>
        <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">Artigos e Publicações</h2>
        <p className="text-muted-foreground max-w-[600px] mx-auto mt-3 text-[0.95rem]">
          Produção científica nas áreas de IA na educação, formação docente, tecnologias educacionais e letramento digital.
        </p>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {publications.map((pub) => (
          <AnimateOnScroll key={pub.title}>
            <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors h-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {pub.tag}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">{pub.date}</span>
              </div>
              <h3 className="font-display text-base font-bold leading-snug mb-2">{pub.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pub.desc}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default PublicacoesSection;
