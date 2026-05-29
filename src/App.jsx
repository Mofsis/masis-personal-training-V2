import React from 'react';
import { Phone, MessageCircle, MapPin, Mail, Star, ChevronRight, Check } from 'lucide-react';

const services = [
  { title: 'Private Strength Coaching', desc: 'Precision programming for muscle, strength, and physique transformation.' },
  { title: 'Body Recomposition', desc: 'Lose fat while building a stronger, more athletic body.' },
  { title: 'Mobility & Rehab', desc: 'Smarter movement, injury-conscious programming, and pain reduction.' },
  { title: 'Performance Training', desc: 'Athletic conditioning inspired by strength and combat performance.' },
  { title: 'Kettlebell & Functional Training', desc: 'Explosive movement, conditioning, and functional strength.' },
  { title: 'Executive Coaching', desc: 'High-efficiency training for busy professionals.' },
];

const faqs = [
  ['Do you work with beginners?', 'Yes. Programs are fully tailored to your current level, goals, and limitations.'],
  ['Do you help with injuries?', 'Yes, movement quality and rehab-informed coaching are part of the approach.'],
  ['How often should I train?', 'Most clients see strong results with 2–4 structured sessions weekly.'],
  ['Do you provide nutrition guidance?', 'Yes, body composition support and practical nutritional guidance are included.'],
];

const testimonials = [
  {
    quote: 'Professional, structured, and genuinely premium coaching.',
    name: 'Michael R.',
    role: 'Entrepreneur'
  },
  {
    quote: 'The first time training actually fit my schedule and delivered results.',
    name: 'David K.',
    role: 'Finance Professional'
  },
  {
    quote: 'Strength, mobility, and body composition all improved dramatically.',
    name: 'Alex S.',
    role: 'Creative Director'
  },
  {
    quote: 'The most efficient coaching investment I have made for my health.',
    name: 'Thomas V.',
    role: 'Business Owner'
  },
];

const ContactLine = ({ icon, text }) => (
  <p className="flex items-center gap-3 text-lg text-zinc-300 hover:text-zinc-100 transition-colors duration-300">
    {icon}
    <span>{text}</span>
  </p>
);

export default function MasisLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="https://wa.me/31624893690"
        className="fixed bottom-6 right-6 z-50 bg-amber-500 text-black p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
      >
        <MessageCircle size={28} />
      </a>

      <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-black/85 border-b border-zinc-900 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
          <div className="flex items-center gap-3"><img src="/assets/logo.png" alt="Masis Logo" className="h-12 w-auto" /><h1 className="font-bold tracking-[0.2em] text-sm text-zinc-100">MASIS PERSONAL TRAINING</h1></div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-300 items-center">
            <a href="#services" className="hover:text-amber-400 transition-colors duration-300">Services</a>
            <a href="#about" className="hover:text-amber-400 transition-colors duration-300">About</a>
            <a href="#pricing" className="hover:text-amber-400 transition-colors duration-300">Pricing</a>
            <a href="#faq" className="hover:text-amber-400 transition-colors duration-300">FAQ</a>
          </div>
          <a href="https://wa.me/31624893690" className="bg-amber-500 hover:bg-amber-400 transition-all duration-300 text-black px-5 py-3 rounded-xl font-semibold shadow-lg shadow-amber-500/20">
            WhatsApp
          </a>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.08),transparent_40%)] after:absolute after:inset-0 after:bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.02),transparent)]">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-44 grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <p className="text-amber-400 uppercase tracking-[0.4em] text-xs mb-6">Private Personal Training • Amsterdam</p>
            <h2 className="text-5xl md:text-7xl xl:text-[7rem] font-bold leading-[0.92] tracking-tight text-zinc-100">Private Coaching. Maximum Focus. Real Results.</h2>
            <p className="mt-10 text-xl md:text-2xl text-zinc-300 leading-relaxed max-w-2xl font-light">
              Train in a private Amsterdam facility with a coach who combines strength training, kettlebells, rope flow, rehabilitation principles and performance coaching into one complete system.
            </p>
            <div className="mt-12 flex flex-wrap gap-5">
              <a href="https://wa.me/31624893690" className="bg-amber-500 text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 hover:bg-amber-400 transition-all duration-300 shadow-2xl shadow-amber-500/20">
                <MessageCircle size={18} /> Start on WhatsApp
              </a>
              <a href="#contact" className="border border-zinc-700 px-8 py-4 rounded-2xl hover:bg-zinc-900 hover:border-zinc-500 transition-all duration-300">
                Request Consultation
              </a>
            </div>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-5 text-sm text-zinc-300">
              {['12+ Years Coaching', 'Private Sessions', 'Elite Certifications', 'Amsterdam Based'].map((item) => (
                <div key={item}>
                  <Check className="text-amber-400 mb-2" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="relative overflow-hidden rounded-[2rem] border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black shadow-[0_0_120px_rgba(245,158,11,0.08)] min-h-[720px] flex flex-col items-center justify-center shadow-2xl p-10 text-center before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.15),transparent_45%)]">
<img
                src="/assets/masis-hero.jpg"
                alt="Personal Training"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <div className="relative z-10 bg-black/40 p-6 rounded-2xl">
                <p className="text-zinc-100 text-2xl font-semibold">Train With Masis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 bg-zinc-950 border-y border-zinc-900 overflow-hidden before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.04),transparent_55%)]">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full" />
          <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Busy. Successful. But your body is paying the price.</h3>
          <p className="text-zinc-300 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
            Long workdays, stress, inconsistent training, nagging injuries, and lack of structure destroy progress. This is premium coaching designed around your life.
          </p>
        </div>
      </section>

      <section id="services" className="relative max-w-7xl mx-auto px-6 py-40">
        <div className="absolute right-0 top-32 hidden xl:block w-72 h-72 bg-amber-500/5 blur-3xl rounded-full" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-3">Premium Coaching</p>
            <h3 className="text-4xl font-bold">Coaching Services</h3>
          </div>
          <p className="text-zinc-400 max-w-xl">Tailored high-performance coaching designed for ambitious professionals seeking transformation, longevity, and sustainable results.</p>
        </div>
        <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch auto-rows-fr">
          <div className="absolute hidden lg:block -left-32 top-1/2 w-64 h-64 bg-amber-500/5 blur-3xl rounded-full" />
          {services.map((s) => (
            <div key={s.title} className="group relative overflow-hidden bg-zinc-950 border border-zinc-800 rounded-3xl p-8 hover:border-amber-500 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 backdrop-blur-xl before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.05),transparent_50%)]">
              <h4 className="relative z-10 text-2xl font-semibold mb-4 group-hover:text-amber-400 transition-colors duration-300">{s.title}</h4>
              <p className="relative z-10 text-zinc-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-zinc-950 px-6 py-36 border-y border-zinc-900 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_left,rgba(245,158,11,0.05),transparent_40%)]">
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-black to-zinc-900 min-h-[500px] flex flex-col items-center justify-center p-8 text-center shadow-2xl">
            <div className="w-24 h-24 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6" />
            <p className="text-zinc-300 font-semibold">Private Premium Studio</p>
            <img src="/assets/gym-1.jpg" alt="Private Gym" className="w-full h-full object-cover rounded-2xl" />
          </div>
          <div>
            <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-4">Elite Coaching</p>
            <h3 className="text-4xl md:text-5xl xl:text-6xl font-bold mb-8 leading-tight">About Masis</h3>
            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              With 12+ years coaching clients and over 20 years of training experience, Masis combines high-level coaching with practical transformation strategies.
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-zinc-300 mt-10">
              <div>Overload Worldwide — Top A</div>
              <div>Master Kettlebell Instructor</div>
              <div>Mylogenics Rehab</div>
              <div>Powerlifting Coaching</div>
              <div>ALOO Anatomy</div>
              <div>Rope Flow / Macebell</div>
            </div>
          </div>
        </div>
      </section>

      
      
<section className="max-w-7xl mx-auto px-6 py-24">
  <div className="text-center mb-12">
    <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-4">Private Gym</p>
    <h3 className="text-4xl md:text-5xl font-bold">Train In An Exclusive Environment</h3>
  </div>
  <div className="grid md:grid-cols-2 gap-6">
    <img src="/assets/gym-1.jpg" className="rounded-3xl h-80 w-full object-cover" />
    <img src="/assets/gym-2.jpg" className="rounded-3xl h-80 w-full object-cover" />
    <img src="/assets/gym-3.jpg" className="rounded-3xl h-80 w-full object-cover" />
    <img src="/assets/gym-4.jpg" className="rounded-3xl h-80 w-full object-cover" />
  </div>
</section>
<section className="max-w-7xl mx-auto px-6 py-24">
<div className="grid md:grid-cols-3 gap-8">
<div><img src="/assets/ropeflow.jpg" className="rounded-3xl h-72 w-full object-cover"/><h4 className="mt-4 text-2xl font-bold">Rope Flow</h4></div>
<div><img src="/assets/pads.jpg" className="rounded-3xl h-72 w-full object-cover"/><h4 className="mt-4 text-2xl font-bold">Pads Training</h4></div>
<div><img src="/assets/chess.png" className="rounded-3xl h-72 w-full object-cover"/><h4 className="mt-4 text-2xl font-bold">Strategy & Focus</h4></div>
</div>
</section>
<section className="relative overflow-hidden bg-black px-6 py-32 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-4">Authority</p>
            <h3 className="text-4xl md:text-5xl font-bold">Why Clients Choose Masis</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['12+ Years Coaching','20+ Years Training','8+ Specialist Certifications','100% Tailored Coaching'].map((x)=>(
              <div key={x} className="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-10 text-center">
                <div className="text-amber-400 text-5xl font-bold mb-4">{x.split(' ')[0]}</div>
                <p className="text-zinc-300">{x.replace(x.split(' ')[0]+' ','')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
<section className="relative max-w-7xl mx-auto px-6 py-40">
        <h3 className="text-4xl md:text-5xl font-bold mb-4 text-center">Client Experience</h3>
        <p className="text-zinc-400 text-center max-w-3xl mx-auto mb-12">Results-focused coaching trusted by professionals seeking premium guidance, accountability, and transformation.</p>
        <div className="absolute left-0 top-40 hidden xl:block w-72 h-72 bg-amber-500/5 blur-3xl rounded-full" />
        <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 hover:border-amber-500 hover:-translate-y-2 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10">
              <Star className="text-amber-400 mb-4" />
              <p className="text-zinc-300 italic text-lg leading-relaxed">“{t.quote}”</p>
              <div className="mt-8 border-t border-zinc-800 pt-5">
                <p className="font-semibold text-zinc-100">{t.name}</p>
                <p className="text-zinc-500 text-sm mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-16">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-4">Results</p>
          <h3 className="text-4xl md:text-5xl font-bold">What Clients Experience</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {['Stronger','Leaner','Pain-Free Movement','More Energy'].map((r)=>(
            <div key={r} className="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-8">
              <h4 className="text-amber-400 text-2xl font-bold mb-4">{r}</h4>
              <p className="text-zinc-300">Premium coaching focused on measurable results.</p>
            </div>
          ))}
        </div>
      </section>
<section id="pricing" className="relative overflow-hidden bg-gradient-to-b from-zinc-950 to-black px-6 py-40 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.06),transparent_50%)]">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-bold mb-14">Premium Coaching Investment</h3>
          <div className="grid md:grid-cols-3 gap-8 items-stretch mt-16">
            {[
              ['Starter', '€120', 'Private high-performance session'],
              ['Performance', '€950', 'Focused transformation coaching package'],
              ['Executive', '€1850', 'Exclusive ongoing premium coaching'],
            ].map(([name, price, desc]) => (
              <div key={name} className={`rounded-[2rem] p-10 border transition-all duration-500 backdrop-blur-xl hover:-translate-y-3 hover:shadow-2xl ${name === 'Performance' ? 'border-amber-500 bg-black scale-105 shadow-2xl shadow-amber-500/10' : 'border-zinc-800 bg-black'}`}>
                <h4 className="text-2xl font-bold tracking-wide">{name}</h4>
                <p className="text-5xl md:text-6xl text-amber-400 my-6 font-bold tracking-tight">{price}</p>
                <p className="relative z-10 text-zinc-300 leading-relaxed">{desc}</p><ul className="mt-4 text-sm text-zinc-400 space-y-2"><li>✓ Coaching</li><li>✓ Programming</li><li>✓ Accountability</li></ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-5xl mx-auto px-6 py-32 scroll-mt-24">
        <h3 className="text-4xl md:text-5xl font-bold mb-12 text-center">Frequently Asked Questions</h3>
        <div className="space-y-6 max-w-4xl mx-auto mt-14">
          {faqs.map(([q, a]) => (
            <div key={q} className="border border-zinc-800 rounded-2xl p-7 bg-zinc-950 hover:border-amber-500 hover:-translate-y-1 transition-all duration-300 shadow-lg">
              <h4 className="text-xl font-semibold mb-3">{q}</h4>
              <p className="text-zinc-300">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-32 bg-black border-y border-zinc-900 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.04),transparent_55%)]">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl xl:text-6xl font-bold mb-6 leading-tight">Train In Privacy. Perform At Your Best.</h3>
          <p className="text-zinc-300 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed font-light">Designed for ambitious professionals who want expert coaching without the chaos of crowded gyms.</p>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-zinc-950 px-6 py-44 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom,rgba(245,158,11,0.05),transparent_45%)]">
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
          <div>
            <h3 className="text-5xl md:text-6xl xl:text-7xl font-bold mb-8 leading-[0.95] tracking-tight">Ready To Start?</h3>
            <p className="text-zinc-300 text-xl md:text-2xl mb-10 max-w-xl leading-relaxed font-light">Take the first step toward a stronger, leaner, higher-performing version of yourself.</p>
            <div className="space-y-5">
              <ContactLine icon={<Phone className="text-amber-400" />} text="06 2489 3690" />
              <ContactLine icon={<Mail className="text-amber-400" />} text="cervantes_2@hotmail.com\nH.J.E. Wenckebachweg 135 -1H, 1096 AM Amsterdam" />
              <ContactLine icon={<MessageCircle className="text-amber-400" />} text="@zibsiszibzibgrotezib" />
              <ContactLine icon={<MapPin className="text-amber-400" />} text="Amsterdam" />
            </div>
          </div>
          <div className="bg-black/90 border border-zinc-800 rounded-[2rem] p-10 shadow-[0_0_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
            <input className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 outline-none p-4 rounded-xl mb-4 transition-all duration-300" placeholder="Full Name" />
            <input className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 outline-none p-4 rounded-xl mb-4 transition-all duration-300" placeholder="Phone Number" />
            <input className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 outline-none p-4 rounded-xl mb-4 transition-all duration-300" placeholder="Email" />
            <select className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 outline-none p-4 rounded-xl mb-4 transition-all duration-300"><option>Fat Loss</option><option>Muscle Building</option><option>Strength</option><option>Mobility</option><option>Performance</option><option>General Health</option></select><textarea className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 outline-none p-4 rounded-xl mb-6 h-36 transition-all duration-300" placeholder="Tell me your goals" />
            <form action="https://formspree.io/f/your-form-id" method="POST"><button className="w-full bg-amber-500 hover:bg-amber-400 hover:scale-[1.01] transition-all duration-300 text-black py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20">
              Request Consultation <ChevronRight size={18} />
            </button></form>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 bg-black px-6 py-24 text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4">
          <p>© Masis Personal Training</p>
          <p>Premium Private Coaching • Amsterdam</p>
        </div>
      </footer>
    </div>
  );
}
