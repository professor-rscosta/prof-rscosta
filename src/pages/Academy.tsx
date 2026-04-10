import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Play, X, ArrowLeft } from "lucide-react";

/* ─── Video Data ─── */
const videos = [
  {
    title: "Introdução às Metodologias Ativas",
    duration: "12:45",
    category: "Educação",
    thumbnail: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Descubra como aplicar metodologias ativas em sala de aula para engajar estudantes e promover aprendizagem significativa.",
  },
  {
    title: "IA Generativa na Sala de Aula",
    duration: "18:30",
    category: "Inteligência Artificial",
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Explore o potencial da IA generativa como ferramenta pedagógica e suas aplicações práticas no ensino.",
  },
  {
    title: "Gamificação: Teoria e Prática",
    duration: "22:10",
    category: "Educação",
    thumbnail: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Aprenda a integrar elementos de jogos no processo educacional para aumentar motivação e retenção de conteúdo.",
  },
  {
    title: "Python para Educadores",
    duration: "15:55",
    category: "Programação",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Primeiros passos em Python voltado para professores que desejam integrar programação no currículo escolar.",
  },
  {
    title: "Robótica Educacional Básica",
    duration: "25:00",
    category: "Programação",
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Fundamentos de robótica aplicada à educação básica com projetos práticos e acessíveis.",
  },
  {
    title: "Chatbots com IA na Educação",
    duration: "20:15",
    category: "Inteligência Artificial",
    thumbnail: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Como criar e utilizar chatbots inteligentes para suporte ao aluno e tutoria automatizada.",
  },
  {
    title: "Fundamentos de Redes",
    duration: "30:00",
    category: "Redes de Computadores",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Conceitos essenciais de redes de computadores: protocolos, topologias e arquitetura TCP/IP.",
  },
  {
    title: "Segurança em Redes",
    duration: "27:40",
    category: "Redes de Computadores",
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&q=80",
    videoId: "dQw4w9WgXcQ",
    summary: "Princípios de segurança da informação aplicados a redes corporativas e educacionais.",
  },
];

const categories = ["Todos", "Programação", "Educação", "Inteligência Artificial", "Redes de Computadores"];

/* ─── Carousel Row Component ─── */
const CarouselRow = ({
  title,
  items,
  onPlay,
}: {
  title: string;
  items: typeof videos;
  onPlay: (id: string) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  if (items.length === 0) return null;

  return (
    <div className="mb-12">
      <h3 className="font-display text-xl font-bold mb-5 text-foreground px-1">{title}</h3>
      <div className="relative group/row">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight size={20} />
        </button>

        <div
          ref={ref}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {items.map((v, i) => (
            <div
              key={i}
              className="min-w-[300px] max-w-[300px] flex-shrink-0 snap-start cursor-pointer group/card rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-[0_8px_30px_hsla(40,65%,55%,0.12)] hover:-translate-y-1"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/50 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                    <Play size={22} className="text-primary-foreground ml-0.5" fill="currentColor" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 bg-background/80 backdrop-blur text-xs px-2 py-0.5 rounded font-medium">
                  {v.duration}
                </span>
                <span className="absolute top-2 left-2 bg-primary/90 text-primary-foreground text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                  {v.category}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-body text-sm font-bold leading-snug mb-2">{v.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{v.summary}</p>
                <button
                  onClick={() => onPlay(v.videoId)}
                  className="w-full py-2 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                >
                  ▶ Assistir
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Academy Page ─── */
const Academy = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [modalVideo, setModalVideo] = useState<string | null>(null);

  const filtered = activeCategory === "Todos" ? videos : videos.filter((v) => v.category === activeCategory);

  // Group by category for Netflix-style rows
  const grouped = categories.slice(1).reduce<Record<string, typeof videos>>((acc, cat) => {
    const items = videos.filter((v) => v.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ─── Top Bar ─── */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-background/95 backdrop-blur-xl border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Voltar ao Portfólio</span>
          </Link>
          <span className="font-display text-lg font-bold">
            <span className="text-primary">RSC</span> Academy
          </span>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsla(40,65%,55%,0.08),transparent_60%)]" />
        <div className="relative z-10 container py-20 md:py-28 text-center">
          <span className="inline-block text-primary text-xs tracking-[0.3em] uppercase font-semibold mb-4 border border-primary/20 px-4 py-1.5 rounded-full">
            Plataforma de Aprendizagem
          </span>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] mb-6">
            RSC <span className="text-gradient-gold">Academy</span>
          </h1>
          <p className="text-muted-foreground max-w-[560px] mx-auto text-base md:text-lg leading-relaxed">
            Conteúdos exclusivos sobre Programação, Educação, Inteligência Artificial e Redes de Computadores.
          </p>
        </div>
      </section>

      {/* ─── Category Filter ─── */}
      <div className="container">
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Content ─── */}
      <div className="container pb-20">
        {activeCategory === "Todos" ? (
          // Netflix-style rows grouped by category
          Object.entries(grouped).map(([cat, items]) => (
            <CarouselRow key={cat} title={cat} items={items} onPlay={setModalVideo} />
          ))
        ) : (
          // Single filtered row
          <CarouselRow title={activeCategory} items={filtered} onPlay={setModalVideo} />
        )}
      </div>

      {/* ─── Video Modal ─── */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-[200] bg-background/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setModalVideo(null)}
        >
          <div
            className="relative w-full max-w-[960px] aspect-video bg-card rounded-xl overflow-hidden shadow-2xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalVideo(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:text-primary transition-colors"
            >
              <X size={18} />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${modalVideo}?autoplay=1`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full border-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Academy;
