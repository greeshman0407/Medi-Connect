import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, Video, Pill, FlaskConical, CalendarDays, ShieldCheck } from "lucide-react";

const HERO_BG = "https://static.prod-images.emergentagent.com/jobs/4d7fc6b3-2f62-43db-8d71-a02b05f68959/images/3c1518a5ae4be5beb43ef65f7a5d66e9c634583d00a5974803626fa5fe623063.png";
const AI_VIS = "https://static.prod-images.emergentagent.com/jobs/4d7fc6b3-2f62-43db-8d71-a02b05f68959/images/4e513c6839eb1564e249ddb9ccb612fd1663d163ac72b1fcad809ab1ddde3e38.png";

const features = [
  { icon: Sparkles, title: "AI Symptom Check", desc: "Tell us how you feel. Our AI suggests likely causes and the right specialist.", to: "/symptoms", color: "bg-[#C2D5C4]" },
  { icon: Video, title: "Video Consultation", desc: "Connect face-to-face with verified doctors from anywhere.", to: "/doctors", color: "bg-[#F2EFEB]" },
  { icon: Pill, title: "Medicines at Home", desc: "Order prescribed meds and daily wellness — delivered fast.", to: "/pharmacy", color: "bg-[#EAB308]/20" },
  { icon: FlaskConical, title: "Lab Sample at Home", desc: "A technician visits you, picks the sample, reports come online.", to: "/lab", color: "bg-[#D96C4E]/20" },
];

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-24 px-6 lg:px-10">
        <img src={HERO_BG} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <span className="tag-pill mb-6">Your Calm Healthcare Companion</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-6">
              Care that listens.<br />
              <span className="text-[#D96C4E]">Clarity that heals.</span>
            </h1>
            <p className="text-lg text-[#5C6A5A] max-w-xl mb-10 leading-relaxed">
              Describe your symptoms, consult trusted doctors over video, order medicines, and book lab tests at home — all in one calm, uncluttered space.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/symptoms" data-testid="hero-start-button"
                className="group inline-flex items-center gap-2 bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full px-8 py-4 font-semibold transition-transform hover:-translate-y-1">
                Start Symptom Check <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition" />
              </Link>
              <Link to="/doctors" data-testid="hero-browse-doctors"
                className="inline-flex items-center gap-2 border border-[#2D4A22] text-[#2D4A22] hover:bg-[#F2EFEB] rounded-full px-8 py-4 font-semibold">
                Browse Doctors
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-[#5C6A5A]">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#2D4A22]" /> End-to-end private</div>
              <div className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-[#2D4A22]" /> 24/7 booking</div>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-fade-up delay-200">
            <div className="relative rounded-[32px] bg-white p-6 shadow-[0_20px_40px_rgb(44,61,42,0.08)] border border-[#E5E3DC]">
              <img src={AI_VIS} alt="AI visual" className="w-full h-[360px] object-cover rounded-[24px]" />
              <div className="absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-4 shadow-lg">
                <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#5C6A5A]">AI Triage</p>
                <p className="font-display text-lg font-semibold mt-1">“Likely: Seasonal flu”</p>
              </div>
              <div className="absolute -top-4 -right-4 animate-floaty">
                <div className="bg-[#2D4A22] text-white rounded-2xl px-4 py-3 flex items-center gap-2 shadow-lg">
                  <Sparkles className="w-4 h-4" /> <span className="text-sm font-semibold">GPT-5.2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO FEATURES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <span className="tag-pill mb-3">What you can do</span>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Five flows. One quiet app.</h2>
          </div>
          <p className="max-w-md text-[#5C6A5A]">Everything you need before, during, and after a doctor visit — thoughtfully stitched together.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Link key={f.title} to={f.to}
              data-testid={`feature-card-${i}`}
              className="card-hover group bg-white border border-[#E5E3DC] rounded-[24px] p-8 flex flex-col gap-5 relative overflow-hidden">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${f.color}`}>
                <f.icon className="w-6 h-6 text-[#2D4A22]" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-[#5C6A5A] leading-relaxed">{f.desc}</p>
              </div>
              <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-[#2D4A22]">
                Explore <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="tag-pill mb-3">How it works</span>
            <h2 className="text-4xl font-bold mb-4">Three small steps. A big exhale.</h2>
            <p className="text-[#5C6A5A]">No endless forms. No waiting rooms. Just a calm flow designed around how people actually feel when they&apos;re unwell.</p>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Describe", d: "Type how you feel. Our AI listens and gently narrows it down." },
              { n: "02", t: "Connect", d: "Pick a verified doctor nearby. Video call within minutes." },
              { n: "03", t: "Recover", d: "Medicines delivered, labs at your door, appointments tracked." },
            ].map(s => (
              <div key={s.n} className="bg-[#F2EFEB] rounded-[24px] p-8">
                <p className="font-display text-5xl font-bold text-[#2D4A22]/40 mb-6">{s.n}</p>
                <h4 className="font-display text-xl font-semibold mb-2">{s.t}</h4>
                <p className="text-sm text-[#5C6A5A] leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="relative bg-[#2D4A22] text-white rounded-[32px] p-12 lg:p-16 overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#D96C4E]/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h3 className="font-display text-4xl lg:text-5xl font-bold mb-4">Not feeling 100%?</h3>
            <p className="text-white/80 mb-8 text-lg">Start with a quick symptom check. It takes 30 seconds and nudges you in the right direction.</p>
            <Link to="/symptoms" data-testid="cta-symptom-check"
              className="inline-flex items-center gap-2 bg-[#D96C4E] hover:bg-[#C05A3D] rounded-full px-8 py-4 font-semibold transition">
              Begin now <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5E3DC] py-8 px-6">
        <div className="max-w-7xl mx-auto flex justify-between text-sm text-[#5C6A5A]">
          <span>© 2026 MediConnect</span>
          <span>Built with care.</span>
        </div>
      </footer>
    </div>
  );
}
