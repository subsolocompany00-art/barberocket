import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Scissors, 
  CheckCircle2, 
  Smartphone, 
  TrendingUp, 
  AlertTriangle, 
  Download, 
  MessageCircle,
  ShieldCheck,
  ChevronDown,
  Timer
} from 'lucide-react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-brand-darker/90 backdrop-blur-md border-b border-white/10">
    <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Rocket className="text-brand-orange w-6 h-6" />
        <span className="font-display text-xl tracking-wider text-white">BARBER<span className="text-brand-orange">ROCKET</span></span>
      </div>
      <a href="#pricing" className="hidden md:block bg-brand-orange hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105 text-sm uppercase tracking-wide">
        Quero Decolar
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 px-4 overflow-hidden min-h-screen flex items-center justify-center">
    {/* Background Effects */}
    <div className="absolute inset-0 bg-brand-darker bg-grid-pattern opacity-20"></div>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-orange/20 rounded-full blur-[120px]"></div>

    <div className="relative max-w-4xl mx-auto text-center z-10">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 animate-fade-in-up">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange"></span>
        </span>
        <span className="text-sm font-semibold text-gray-300">Oferta por Tempo Limitado</span>
      </div>

      <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-2xl">
        FAÇA SUA BARBEARIA <br />
        <span className="text-brand-orange">DECOLAR</span> NO INSTA
      </h1>

      <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
        Chega de perfil parado. Tenha acesso imediato a um arsenal de artes profissionais que transformam seguidores em clientes fiéis.
      </p>

      <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
        <a href="#pricing" className="w-full md:w-auto bg-gradient-to-r from-brand-orange to-red-600 text-white font-black text-lg py-4 px-10 rounded-lg shadow-[0_0_30px_-5px_rgba(255,87,34,0.5)] hover:shadow-[0_0_50px_-5px_rgba(255,87,34,0.7)] transition-all transform hover:-translate-y-1 hover:scale-105 flex items-center justify-center gap-2">
          <Rocket className="w-6 h-6" />
          QUERO O PACOTE AGORA
        </a>
        <a href="#features" className="text-gray-400 hover:text-white font-semibold flex items-center gap-2 transition-colors">
          Saber mais <ChevronDown className="w-4 h-4" />
        </a>
      </div>
      
      <div className="mt-12 flex items-center justify-center gap-6 text-gray-500 text-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          <span>Compra Segura</span>
        </div>
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-blue-500" />
          <span>Acesso Imediato</span>
        </div>
      </div>
    </div>
  </section>
);

const PainPoints = () => (
  <section className="py-20 bg-brand-dark border-t border-white/5">
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-display text-4xl text-white">
            SUA BARBEARIA É BOA, <br />
            <span className="text-red-500">MAS SEU PERFIL NÃO?</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Você corta bem, tem um ambiente legal, mas na hora de postar... falta criatividade ou qualidade. O resultado? O cliente vai no concorrente que parece "mais profissional".
          </p>
          <ul className="space-y-4">
            {[
              "Perfil parado e sem engajamento",
              "Artes fracas que não passam credibilidade",
              "Perdendo tempo tentando criar posts do zero",
              "Feed bagunçado que afasta clientes premium"
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-gray-300">
                <AlertTriangle className="text-red-500 w-5 h-5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-red-500/10 blur-3xl rounded-full"></div>
          <div className="relative bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 opacity-50">
                <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
                <div className="h-4 bg-gray-700 rounded w-32"></div>
              </div>
              <div className="h-48 bg-gray-800/50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-700">
                <span className="text-gray-600 font-display text-xl uppercase">Post sem graça...</span>
              </div>
              <div className="h-4 bg-gray-700 rounded w-3/4 opacity-50"></div>
            </div>
            <div className="absolute -right-4 -bottom-4 bg-red-600 text-white font-bold px-4 py-2 rounded-lg transform rotate-3 shadow-lg">
              ISSO ACABA HOJE!
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Benefits = () => (
  <section id="features" className="py-24 bg-brand-darker relative">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <span className="text-brand-orange font-bold tracking-widest uppercase text-sm">O Que Você Recebe</span>
        <h2 className="font-display text-4xl md:text-5xl mt-2 mb-6">MÁQUINA DE ATRAIR CLIENTES</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Tudo o que você precisa para transformar seu Instagram e WhatsApp em ferramentas de venda automática.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            icon: <Smartphone className="w-8 h-8 text-blue-500" />,
            title: "Feed & Status",
            desc: "Formatos prontos para o feed (quadrado) e stories/status (vertical). Cubra todas as redes."
          },
          {
            icon: <Scissors className="w-8 h-8 text-brand-orange" />,
            title: "Foco no Barbeiro",
            desc: "Artes específicas para cortes, barba, pezinho, promoções de dia dos pais, natal e mais."
          },
          {
            icon: <Download className="w-8 h-8 text-green-500" />,
            title: "Pronto para Postar",
            desc: "Não perca horas editando. É só baixar o arquivo em alta qualidade e postar na hora."
          },
          {
            icon: <TrendingUp className="w-8 h-8 text-purple-500" />,
            title: "Design Moderno",
            desc: "Visual dark, agressivo e elegante. Exatamente o que o público masculino valoriza."
          },
          {
            icon: <MessageCircle className="w-8 h-8 text-yellow-500" />,
            title: "Suporte 24h",
            desc: "Teve dúvida de como baixar ou usar? Chama a gente no WhatsApp a qualquer hora."
          },
          {
            icon: <Rocket className="w-8 h-8 text-red-500" />,
            title: "Crescimento Real",
            desc: "Nosso símbolo é o foguete porque a meta é simples: subir o nível e trazer dinheiro."
          }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors group cursor-default">
            <div className="bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="font-display text-2xl mb-3 text-gray-100">{item.title}</h3>
            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds === 0) {
          if (prev.minutes === 0) return { minutes: 14, seconds: 59 }; // Reset loop
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-brand-dark to-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-50"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl md:text-5xl mb-4">QUANTO CUSTA O SEU SUCESSO?</h2>
        <p className="text-xl text-gray-400 mb-12">Menos que o valor de um corte de cabelo.</p>

        <div className="bg-gradient-to-br from-gray-900 to-black border border-brand-orange/30 p-8 md:p-12 rounded-3xl relative shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
          
          <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-bl-xl rounded-tr-2xl uppercase tracking-wider animate-pulse">
            Oferta Relâmpago
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left space-y-6 flex-1">
              
              {/* Countdown Timer */}
              <div className="flex items-center gap-2 text-brand-orange bg-brand-orange/10 p-3 rounded-lg w-fit border border-brand-orange/20">
                <Timer className="w-5 h-5 animate-pulse" />
                <span className="font-bold font-mono text-lg">
                  EXPIRA EM: {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>

              <div>
                <span className="text-gray-500 line-through text-xl">De R$ 79,99</span>
                <div className="flex items-center gap-3">
                  <span className="text-6xl md:text-7xl font-display text-white">59,99</span>
                  <div className="flex flex-col">
                     <span className="text-brand-orange font-black text-lg">PAGAMENTO ÚNICO</span>
                     <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded">Sem mensalidades</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 pt-2">
                {[
                  "Acesso Vitalício ao Pacote",
                  "Artes para Feed e Stories",
                  "Bônus: Legendas que vendem",
                  "Suporte Prioritário WhatsApp"
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-300 font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full md:w-auto flex flex-col items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
              
              {/* Scarcity Bar */}
              <div className="text-center w-full mb-2">
                <p className="text-sm text-gray-400 mb-2 flex items-center justify-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  <strong className="text-white">Poucas unidades</strong> restam hoje
                </p>
                <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[85%] animate-pulse"></div>
                </div>
              </div>

              <a href="https://pay.kiwify.com.br/H9MvrBI" className="w-full bg-green-600 hover:bg-green-500 text-white font-black text-xl py-5 px-8 rounded-xl shadow-[0_0_20px_rgba(22,163,74,0.5)] transition-all transform hover:scale-105 hover:shadow-[0_0_30px_rgba(22,163,74,0.7)] text-center flex flex-col items-center group">
                <span className="flex items-center gap-2">
                   QUERO DECOLAR <Rocket className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                </span>
                <span className="text-xs font-normal opacity-90 mt-1 uppercase tracking-wider text-green-100">Download Imediato</span>
              </a>
              
              <div className="flex items-center justify-center gap-3 mt-2 border-t border-white/10 pt-4 w-full">
                 <ShieldCheck className="w-8 h-8 text-gray-500" />
                 <div className="text-left">
                    <span className="block text-gray-300 font-bold text-sm">Risco Zero</span>
                    <span className="block text-xs text-gray-500">Garantia de 7 dias ou dinheiro de volta</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black py-12 border-t border-white/10 text-center">
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex justify-center items-center gap-2 mb-6">
        <Rocket className="text-brand-orange w-5 h-5" />
        <span className="font-display text-xl tracking-wider text-white">BARBER<span className="text-brand-orange">ROCKET</span></span>
      </div>
      <p className="text-gray-500 text-sm mb-6">
        Foco total em fazer sua barbearia lotar através de um visual profissional.
      </p>
      <div className="text-gray-600 text-xs">
        &copy; {new Date().getFullYear()} BarberRocket. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

const WhatsAppFloat = () => (
  <a 
    href="https://api.whatsapp.com/send?phone=5511915124499&text=%0AOl%C3%A1%21+%F0%9F%91%8B+Vi+seu+an%C3%BAncio+e+quero+mais+informa%C3%A7%C3%B5es.+Pode+me+ajudar%3F+" 
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-transform hover:scale-110 flex items-center gap-2 font-bold"
    aria-label="Fale conosco no WhatsApp"
  >
    <MessageCircle className="w-6 h-6" />
    <span className="hidden md:inline">Dúvidas?</span>
  </a>
);

function App() {
  return (
    <div className="min-h-screen bg-brand-darker font-sans selection:bg-brand-orange selection:text-white">
      <Navbar />
      <Hero />
      <PainPoints />
      <Benefits />
      <Pricing />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;