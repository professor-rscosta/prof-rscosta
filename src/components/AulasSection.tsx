import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const videos = [
  { title: "Introdução às Metodologias Ativas", duration: "12:45", category: "Educação", thumbnail: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80", videoId: "dQw4w9WgXcQ" },
  { title: "IA Generativa na Sala de Aula", duration: "18:30", category: "IA", thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80", videoId: "dQw4w9WgXcQ" },
  { title: "Gamificação: Teoria e Prática", duration: "22:10", category: "Educação", thumbnail: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=80", videoId: "dQw4w9WgXcQ" },
  { title: "Python para Educadores", duration: "15:55", category: "Programação", thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80", videoId: "dQw4w9WgXcQ" },
  { title: "Robótica Educacional Básica", duration: "25:00", category: "Programação", thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80", videoId: "dQw4w9WgXcQ" },
  { title: "Chatbots com IA na Educação", duration: "20:15", category: "IA", thumbnail: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&q=80", videoId: "dQw4w9WgXcQ" },
];

const categories = ["Todos", "Programação", "Educação", "IA"];

const AulasSection = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [modalVideo, setModalVideo] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === "Todos" ? videos : videos.filter((v) => v.category === activeCategory);

  const scroll = (dir: number) => {
    carouselRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <>
      <section id="academy" className="py-20 px-4 bg-secondary/50">
        <div className="container">
          <AnimateOnScroll className="text-center mb-12">
            <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Academy</span>
            <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">RSC Academy</h2>
            <p className="text-muted-foreground max-w-[600px] mx-auto mt-3 text-[0.95rem]">
              Assista às aulas e conteúdos exclusivos sobre Educação e Tecnologia
            </p>
          </AnimateOnScroll>

          {/* Category tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Carousel */}
          <div className="relative group">
            <button
              onClick={() => scroll(-1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={carouselRef}
              className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
              style={{ scrollbarWidth: "none" }}
            >
              {filtered.map((v, i) => (
                <div
                  key={i}
                  className="min-w-[280px] flex-shrink-0 snap-start cursor-pointer group/card"
                  onClick={() => setModalVideo(v.videoId)}
                >
                  <div className="relative rounded-lg overflow-hidden aspect-video mb-3">
                    <img src={v.thumbnail} alt={v.title} loading="lazy" className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-background/40 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <Play size={20} className="text-primary-foreground ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-background/80 text-xs px-2 py-0.5 rounded">
                      {v.duration}
                    </span>
                  </div>
                  <h3 className="font-body text-sm font-semibold leading-snug">{v.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{v.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Link to full Academy page */}
          <div className="text-center mt-10">
            <Link
              to="/academy"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Explorar RSC Academy →
            </Link>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-[200] bg-background/90 backdrop-blur flex items-center justify-center p-4"
          onClick={() => setModalVideo(null)}
        >
          <div className="relative w-full max-w-[900px] aspect-video bg-card rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModalVideo(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center text-foreground hover:text-primary transition-colors"
            >
              <X size={16} />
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
    </>
  );
};

export default AulasSection;
