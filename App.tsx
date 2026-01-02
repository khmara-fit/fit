import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  AlertTriangle, 
  Zap, 
  TrendingUp, 
  Users, 
  Clock, 
  Award,
  Menu,
  X
} from 'lucide-react';
import Button from './components/Button';
import Section from './components/Section';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scarcityCount, setScarcityCount] = useState(3);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Sticky CTA Logic
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-brand-black text-brand-white min-h-screen selection:bg-brand-accent selection:text-brand-black overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-black italic tracking-tighter text-white">
            ЯРОСЛАВ <span className="text-brand-accent">ХМАРА</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-bold tracking-widest uppercase text-gray-400">
            <button onClick={() => scrollToSection('results')} className="hover:text-brand-accent transition-colors">Результаты</button>
            <button onClick={() => scrollToSection('program')} className="hover:text-brand-accent transition-colors">Программа</button>
            <button onClick={() => scrollToSection('guarantee')} className="hover:text-brand-accent transition-colors">Гарантия</button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
          <div className="hidden md:block">
            <Button onClick={() => scrollToSection('offer')} className="scale-75 origin-right">Начать сейчас</Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-brand-black border-b border-white/10 p-6 flex flex-col gap-4">
            <button onClick={() => scrollToSection('results')} className="text-left font-bold uppercase py-2">Результаты</button>
            <button onClick={() => scrollToSection('program')} className="text-left font-bold uppercase py-2">Программа</button>
            <button onClick={() => scrollToSection('offer')} className="text-left text-brand-accent font-bold uppercase py-2">Записаться</button>
          </div>
        )}
      </nav>

      {/* 1. ATTENTION (Hero) */}
      <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent"></div>
          {/* Dynamic Lines */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-accent/5 -skew-x-12 transform origin-top-right"></div>
        </div>

        <div className="container mx-auto px-6 relative z-30 text-center md:text-left">
          <div className="inline-block mb-4 px-4 py-1 border border-brand-accent/30 rounded-full bg-brand-accent/5 backdrop-blur-sm">
            <span className="text-brand-accent text-xs font-bold tracking-[0.2em] uppercase">Онлайн Фитнес Коучинг</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.9] mb-6 break-words">
            Построй тело <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white">Высокой</span> <br />
            Производительности
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
            Индивидуальная стратегия трансформации для тех, кто не согласен на средний результат. Убери жир, построй мышцы, доминируй.
          </p>
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <Button onClick={() => scrollToSection('offer')} className="text-lg px-8 py-4 md:text-xl md:px-12 md:py-6 w-full md:w-auto">Начать Трансформацию</Button>
            <div className="flex items-center justify-center md:justify-start gap-3 text-sm text-gray-400">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-brand-black"></div>
                <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-brand-black"></div>
                <div className="w-10 h-10 rounded-full bg-gray-500 border-2 border-brand-black flex items-center justify-center text-xs font-bold text-white">+15</div>
              </div>
              <span>уже изменили жизнь</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PROBLEM DEFINITION */}
      <Section className="bg-white text-brand-black" diagonal diagonalDirection="right">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-12 text-center break-words">
            Признай <span className="text-red-600">факты</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <XCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold uppercase mb-2">Застой в результатах</h3>
                  <p className="text-gray-600">Ты ходишь в зал месяцами, но отражение в зеркале не меняется. Вес стоит, мотивация падает.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <XCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold uppercase mb-2">Хаос в питании</h3>
                  <p className="text-gray-600">Диеты из интернета не работают. Ты либо голодаешь, либо срываешься. Нет энергии для жизни.</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 p-8 transform rotate-2 shadow-2xl">
              <p className="text-xl md:text-2xl font-black uppercase italic leading-tight">
                "Большинство людей тренируются годами, чтобы выглядеть так, как будто они вообще не тренируются. <br /><span className="text-red-600">Не будь одним из них.</span>"
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. SOLUTION */}
      <Section className="bg-brand-dark">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-brand-accent/20 blur-3xl rounded-full"></div>
            <img 
              src="./yaroslav.jpg" 
              alt="Yaroslav Khmara" 
              className="relative z-10 w-full aspect-[3/4] object-cover object-bottom rounded-sm border border-white/10 shadow-2xl transform -skew-y-2"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="text-brand-accent font-bold tracking-widest uppercase mb-4">Решение</div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none break-words">
              Система <br />Ярослава Хмара
            </h2>
            <p className="text-gray-400 mb-6 text-lg">
              Это не просто «программа тренировок». Это инженерный подход к твоему телу. Мы убираем догадки и внедряем проверенные протоколы.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Индивидуальная биомеханика движений",
                "Гибкая диета без жестких ограничений",
                "Адаптация под твой образ жизни",
                "Постоянный мониторинг прогресса"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-accent flex items-center justify-center text-brand-black flex-shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="font-semibold text-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 4. ACHIEVEMENTS */}
      <Section className="bg-brand-black border-y border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {[
            { label: "лет в спорте", value: "10+" },
            { label: "трансформаций", value: "15+" },
            { label: "средний результат", value: "-8кг" }
          ].map((stat, i) => (
            <div key={i} className="p-6 border border-white/10 hover:border-brand-accent/50 transition-colors duration-300 group">
              <div className="text-4xl md:text-6xl font-black text-brand-accent mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. BENEFITS */}
      <Section id="program" className="bg-brand-gray" diagonal diagonalDirection="left">
        <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-16 text-center break-words">
          Что ты <span className="text-brand-accent">получаешь</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              title: "Smart Тренинг", 
              desc: "Программа, которая меняется вместе с твоим прогрессом. Видео-техника для каждого упражнения.",
              icon: <Zap className="w-10 h-10 text-brand-accent" />
            },
            { 
              title: "Нутрициология 2.0", 
              desc: "Расчет КБЖУ, примеры меню, обучение управлению голодом. Ешь вкусно и худей.",
              icon: <TrendingUp className="w-10 h-10 text-brand-accent" />
            },
            { 
              title: "Поддержка 24/7", 
              desc: "Личный чат со мной. Ответы на вопросы, корректировки, мотивация когда тяжело.",
              icon: <Users className="w-10 h-10 text-brand-accent" />
            }
          ].map((benefit, i) => (
            <div key={i} className="bg-brand-black p-8 border border-white/5 hover:border-brand-accent transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">{benefit.icon}</div>
              <h3 className="text-2xl font-bold uppercase mb-4">{benefit.title}</h3>
              <p className="text-gray-400 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. SOCIAL PROOF */}
      <Section id="results" className="bg-brand-black">
        <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-16 text-center break-words">
          Реальные <span className="outline-text text-transparent stroke-white" style={{WebkitTextStroke: "1px white"}}>Люди</span><br />
          Реальные <span className="text-brand-accent">Результаты</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {[
            { name: "Сергей, 20 лет", result: "+5кг мышц за 3 месяца", text: "Ярослав полностью перевернул мое представление о тренировках. Раньше я был просто худым, теперь я вижу в зеркале атлета." },
            { name: "Алексей, 18 лет", result: "+25кг в жиме за полгода", text: "Долго не мог пробить плато в жиме лежа. Благодаря корректировке техники и грамотной периодизации, веса наконец-то пошли вверх." }
          ].map((item, i) => (
            <div key={i} className="bg-brand-dark p-8 relative group">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-accent flex items-center justify-center font-black text-brand-black text-xl">"</div>
              <p className="text-lg text-gray-300 italic mb-8 relative z-10">{item.text}</p>
              <div className="flex items-center gap-4 border-t border-white/10 pt-4">
                <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden flex-shrink-0">
                   <img src={`https://picsum.photos/100?random=${i}`} alt="user" className="w-full h-full object-cover grayscale" />
                </div>
                <div>
                  <div className="font-bold text-white uppercase">{item.name}</div>
                  <div className="text-brand-accent text-sm font-bold">{item.result}</div>
                </div>
              </div>
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none"></div>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. OFFER */}
      <Section id="offer" className="bg-white text-brand-black" diagonal diagonalDirection="right">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-2 break-words">Total Transformation</h2>
          <div className="text-gray-500 font-bold tracking-widest uppercase mb-12">Пакет "Все Включено"</div>

          <div className="bg-brand-black text-white p-6 md:p-10 relative overflow-hidden shadow-2xl transform md:rotate-1">
             <div className="absolute top-0 right-0 bg-brand-accent text-brand-black text-xs font-black px-4 py-1 uppercase tracking-widest transform translate-x-4 translate-y-4 rotate-45">ХИТ</div>
             
             {/* Pricing Section with Strikethrough */}
             <div className="flex flex-col items-center mb-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl md:text-3xl font-bold text-gray-500 line-through decoration-red-600 decoration-2">14 900₽</span>
                  <div className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter mb-1">Выгода 5000₽</div>
                </div>
                <div className="text-6xl md:text-7xl font-black text-brand-accent leading-none">
                  9 900₽<span className="text-lg text-gray-400 font-normal">/мес</span>
                </div>
             </div>
             
             <p className="text-gray-400 mb-8 pb-8 border-b border-white/10">Инвестиция в твое новое тело</p>

             <ul className="space-y-4 text-left mb-10 max-w-md mx-auto">
               {[
                 "Персональный план тренировок",
                 "Индивидуальный расчет питания",
                 "Еженедельные чек-ины и корректировки",
                 "Доступ к закрытому приложению",
                 "Чат поддержки 24/7"
               ].map((feat, i) => (
                 <li key={i} className="flex items-center gap-3">
                   <CheckCircle2 className="text-brand-accent w-5 h-5 flex-shrink-0" />
                   <span className="font-medium">{feat}</span>
                 </li>
               ))}
             </ul>

             <Button fullWidth onClick={() => window.open("https://wa.clck.bar/79525623927?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%98%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D0%B5%D1%82%20%D0%BE%D0%BD%D0%BB%D0%B0%D0%B9%D0%BD-%D0%B2%D0%B5%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%B8%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D0%B0%D1%8F%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8F.%20%D0%A5%D0%BE%D1%82%D0%B5%D0%BB(%D0%B0)%20%D0%B1%D1%8B%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D1%81%D0%BE%D0%B7%D0%B2%D0%BE%D0%BD.", "_blank")}>Записаться Сейчас</Button>
          </div>
        </div>
      </Section>

      {/* 8. SCARCITY */}
      <Section className="bg-brand-black pt-20">
        <div className="bg-red-900/20 border border-red-500/30 p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center animate-pulse-slow flex-shrink-0">
               <Clock className="text-white w-6 h-6" />
             </div>
             <div>
               <h4 className="text-red-500 font-black uppercase tracking-wider text-sm mb-1">Ограниченный набор</h4>
               <p className="text-xl md:text-2xl font-bold text-white uppercase">Осталось только <span className="text-red-500">{scarcityCount} места</span> на этот месяц</p>
             </div>
          </div>
          <div className="w-full md:w-auto">
             <div className="h-2 w-full md:w-48 bg-gray-800 rounded-full overflow-hidden">
               <div className="h-full bg-red-600 w-[85%]"></div>
             </div>
             <p className="text-right text-xs text-gray-500 mt-2 uppercase font-bold">85% Заполнено</p>
          </div>
        </div>
      </Section>

      {/* 9. GUARANTEE */}
      <Section id="guarantee" className="bg-brand-black text-center">
        <div className="max-w-2xl mx-auto border border-brand-accent/20 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-brand-accent shadow-[0_0_20px_rgba(204,255,0,0.5)]"></div>
          <ShieldCheck className="w-16 h-16 md:w-20 md:h-20 text-brand-accent mx-auto mb-6" />
          <h3 className="text-2xl md:text-3xl font-black uppercase mb-4">Гарантия Результата</h3>
          <p className="text-gray-400 leading-relaxed text-sm md:text-base">
            Если ты будешь следовать плану на 100% и не увидишь визуальных изменений через 60 дней, я верну тебе деньги. Без вопросов. Я уверен в своей системе.
          </p>
        </div>
      </Section>

      {/* 10. CALL TO ACTION */}
      <Section className="bg-brand-accent text-brand-black py-32" diagonal diagonalDirection="left">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-8xl font-black uppercase italic tracking-tighter mb-8 leading-none">
            Время <br />Пришло
          </h2>
          <p className="text-lg md:text-xl font-bold mb-10 max-w-xl mx-auto">
            Хватит думать. Хватит ждать понедельника. Твое лучшее тело ждет тебя.
          </p>
          <Button 
            variant="black" 
            className="text-lg px-10 py-5 md:text-xl md:px-16 md:py-6 shadow-2xl w-full md:w-auto"
            onClick={() => scrollToSection('offer')}
          >
            Занять Место
          </Button>
        </div>
      </Section>

      {/* 11. WARNING */}
      <div className="bg-brand-black py-16 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 text-gray-500 font-bold uppercase tracking-widest text-sm border border-gray-800 px-4 py-2 rounded">
            <AlertTriangle className="w-4 h-4" />
            <span>Предупреждение</span>
          </div>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Эта программа НЕ для тех, кто ищет волшебную таблетку. Здесь нужно работать. Если вы ленивы и ищете оправдания — пожалуйста, не тратьте мое и свое время.
          </p>
        </div>
      </div>

      {/* 12. REMINDER / FOOTER */}
      <footer className="bg-brand-dark border-t border-white/10 py-12 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-black italic tracking-tighter text-white mb-2">
              ЯРОСЛАВ <span className="text-brand-accent">ХМАРА</span>
            </div>
            <p className="text-gray-500 text-sm">
              Через год ты пожалеешь, что не начал сегодня.
            </p>
          </div>
          <div className="flex gap-6 text-sm text-gray-500 uppercase tracking-wider font-bold">
            <a href="https://www.instagram.com/khmara.fit" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href="https://t.me/khmaraaa" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram</a>
            <a href="https://wa.clck.bar/79525623927?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%98%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D0%B5%D1%82%20%D0%BE%D0%BD%D0%BB%D0%B0%D0%B9%D0%BD-%D0%B2%D0%B5%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%B8%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D0%B0%D1%8F%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8F.%20%D0%A5%D0%BE%D1%82%D0%B5%D0%BB(%D0%B0)%20%D0%B1%D1%8B%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D1%81%D0%BE%D0%B7%D0%B2%D0%BE%D0%BD." target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
          </div>
          <div className="text-gray-700 text-xs">
            © {new Date().getFullYear()} Khmara Fitness. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Mobile CTA */}
      <div className={`fixed bottom-0 left-0 w-full p-4 bg-brand-black/90 backdrop-blur-lg border-t border-white/10 z-50 md:hidden transition-transform duration-300 ${showSticky ? 'translate-y-0' : 'translate-y-full'}`}>
        <Button fullWidth onClick={() => scrollToSection('offer')}>Начать сейчас</Button>
      </div>

    </div>
  );
};

export default App;