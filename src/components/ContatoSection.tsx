import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const ContatoSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();

    if (!name || !email || !message) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("E-mail inválido.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contato" className="py-20 px-4">
      <div className="max-w-[720px] mx-auto">
        <AnimateOnScroll className="text-center mb-12">
          <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">Contato</span>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold mt-2">Vamos Conversar</h2>
          <p className="text-muted-foreground max-w-[600px] mx-auto mt-3 text-[0.95rem]">
            Tem interesse em projetos, parcerias ou formações? Entre em contato e vamos construir juntos o futuro da educação.
          </p>
        </AnimateOnScroll>

        {!submitted ? (
          <AnimateOnScroll>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Seu nome *"
                  required
                  maxLength={100}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Seu e-mail *"
                  required
                  maxLength={255}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <input
                type="text"
                name="subject"
                placeholder="Assunto"
                maxLength={200}
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              <textarea
                name="message"
                placeholder="Sua mensagem *"
                rows={5}
                required
                maxLength={1000}
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                <Send size={18} />
                Enviar Mensagem
              </button>
            </form>
          </AnimateOnScroll>
        ) : (
          <div className="text-center py-16">
            <CheckCircle size={48} className="text-primary mx-auto mb-4" />
            <p className="font-display text-xl">Mensagem enviada com sucesso!</p>
            <p className="text-muted-foreground mt-2">Entrarei em contato em breve.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContatoSection;
