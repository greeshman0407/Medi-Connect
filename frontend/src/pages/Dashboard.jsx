import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import { CalendarDays, Pill, FlaskConical, Sparkles, Video, ArrowUpRight } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [appts, setAppts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [labs, setLabs] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/appointments").then(r => setAppts(r.data)),
      api.get("/orders").then(r => setOrders(r.data)),
      api.get("/lab-bookings").then(r => setLabs(r.data)),
    ]);
  }, []);

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10 animate-fade-up">
        <div>
          <span className="tag-pill mb-3">Your dashboard</span>
          <h1 className="font-display text-4xl lg:text-5xl font-bold">Hi {user?.name?.split(" ")[0]}, how can we help today?</h1>
        </div>
        <Link to="/symptoms" data-testid="dashboard-symptom-cta"
          className="inline-flex items-center gap-2 bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full px-6 py-3 font-semibold transition">
          <Sparkles className="w-4 h-4" /> New symptom check
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Appointments", value: appts.length, icon: CalendarDays, color: "bg-[#C2D5C4]" },
          { label: "Medicine orders", value: orders.length, icon: Pill, color: "bg-[#EAB308]/25" },
          { label: "Lab bookings", value: labs.length, icon: FlaskConical, color: "bg-[#D96C4E]/25" },
          { label: "Video calls", value: appts.filter(a => a.mode === "video").length, icon: Video, color: "bg-[#F2EFEB]" },
        ].map((s, i) => (
          <div key={s.label} className={`animate-fade-up delay-${(i+1)*100} bg-white border border-[#E5E3DC] rounded-[24px] p-6`} data-testid={`stat-${s.label.replace(/\s+/g,"-").toLowerCase()}`}>
            <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center mb-4`}>
              <s.icon className="w-5 h-5 text-[#2D4A22]" />
            </div>
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A] mb-1">{s.label}</p>
            <p className="font-display text-4xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Section title="Appointments" empty="No appointments yet. Book your first one." data-testid="appointments-section">
          {appts.slice(0,5).map(a => (
            <div key={a.id} className="bg-white border border-[#E5E3DC] rounded-[20px] p-5 flex items-center justify-between" data-testid={`appointment-${a.id}`}>
              <div>
                <p className="font-display font-semibold">{a.doctor_name}</p>
                <p className="text-xs text-[#5C6A5A] mt-1">{a.doctor_specialty} · {a.date} at {a.time}</p>
              </div>
              <Link to={`/video/${a.id}`} className="text-[#D96C4E] font-semibold text-sm inline-flex items-center gap-1">
                Join <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </Section>
        <Section title="Orders" empty="No orders yet." data-testid="orders-section">
          {orders.slice(0,5).map(o => (
            <div key={o.id} className="bg-white border border-[#E5E3DC] rounded-[20px] p-5" data-testid={`order-${o.id}`}>
              <div className="flex justify-between">
                <p className="font-display font-semibold">₹{o.total}</p>
                <span className="tag-pill">{o.status}</span>
              </div>
              <p className="text-xs text-[#5C6A5A] mt-2">{o.items.length} item(s) · COD</p>
            </div>
          ))}
        </Section>
        <Section title="Lab bookings" empty="No lab tests booked." data-testid="labs-section">
          {labs.slice(0,5).map(l => (
            <div key={l.id} className="bg-white border border-[#E5E3DC] rounded-[20px] p-5" data-testid={`lab-${l.id}`}>
              <p className="font-display font-semibold">{l.tests.map(t => t.name).join(", ")}</p>
              <p className="text-xs text-[#5C6A5A] mt-1">{l.date} · {l.time_slot} · Tech: {l.technician_name}</p>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}

const Section = ({ title, children, empty, ...rest }) => {
  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children);
  return (
    <div className="flex flex-col gap-4" {...rest}>
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      {hasChildren ? children : <p className="text-sm text-[#5C6A5A] bg-[#F2EFEB] rounded-[20px] p-6">{empty}</p>}
    </div>
  );
};
