import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const WHATSAPP_NUMBER = "5573991311894";

const generateProtocol = (): string => {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(Math.random() * 9999) + 1).padStart(4, "0");
  return `${year}/${seq}`;
};

const ContatoSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [protocol, setProtocol] = useState("");

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10)
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = formatPhone(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name    = (form.elements.namedItem("name")    as HTMLInputElement).value.trim();
    const email   = (form.elements.namedItem("email")   as HTMLInputElement).value.trim();
    const phone   = (form.elements.namedItem("phone")   as HTMLInputElement).value.trim();
    const subject = (form.elements.namedItem("subject") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();

    if (!name || !email || !message) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("E-mail inválido.");
      return;
    }

    const proto = generateProtocol();
    setProtocol(proto);

    const lines = [
      `*Protocolo: ${proto}*`,
      ``,
      `Olá Prof. Me. Ramon Santos Costa,`,
      ``,
      `Você recebeu uma nova mensagem por meio do *RSC Academy*. Confira os detalhes abaixo:`,
      ``,
      `📌 *Dados do Contato*`,
      ``,
      `👤 *Nome:* ${name}`,
      `📧 *E-mail:* ${email}`,
      ...(phone   ? [`📱 *Telefone:* ${phone}`]  : []),
      ...(subject ? [`📝 *Assunto:* ${subject}`] : []),
      ``,
      `💬 *Mensagem:*`,
      message,
      ``,
      `Por favor, responda este contato assim que possível.`,
      ``,
      `_Atenciosamente,_`,
      `_Equipe RSC Academy_`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Seu telefone / WhatsApp"
                  maxLength={16}
                  onChange={handlePhoneInput}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Assunto"
                  maxLength={200}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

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
                Enviar Mensagem via WhatsApp
              </button>
            </form>
          </AnimateOnScroll>
        ) : (
          <div className="text-center py-16">
            <CheckCircle size={48} className="text-primary mx-auto mb-4" />
            <p className="font-display text-xl">Mensagem enviada com sucesso!</p>
            {protocol && (
              <p className="text-muted-foreground text-sm mt-1">
                Protocolo: <span className="text-primary font-semibold">{protocol}</span>
              </p>
            )}
            <p className="text-muted-foreground mt-2">
              O WhatsApp foi aberto com sua mensagem. Entrarei em contato em breve!
            </p>
            <button
              onClick={() => { setSubmitted(false); setProtocol(""); }}
              className="mt-6 text-sm text-primary underline underline-offset-4 hover:opacity-80 transition-opacity"
            >
              Enviar outra mensagem
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContatoSection;
