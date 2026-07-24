import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Calendar } from "@/components/ui/calendar";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Home, Clock } from "lucide-react";

const SLOTS = ["07:00 - 09:00", "09:00 - 11:00", "11:00 - 13:00", "15:00 - 17:00", "17:00 - 19:00"];

export default function Lab() {
  const [tests, setTests] = useState([]);
  const [selected, setSelected] = useState([]);
  const [date, setDate] = useState(new Date());
  const [slot, setSlot] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [booking, setBooking] = useState(false);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => { api.get("/lab-tests").then(r => setTests(r.data)); }, []);

  const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const total = tests.filter(t => selected.includes(t.id)).reduce((s, t) => s + t.price, 0);

  const confirm = async () => {
    if (!user) return nav("/login");
    if (selected.length === 0) return toast.error("Select at least one test");
    if (!slot || !address || !phone) return toast.error("Complete booking details");
    setBooking(true);
    try {
      await api.post("/lab-bookings", {
        test_ids: selected, address, phone,
        date: date.toISOString().split("T")[0], time_slot: slot,
      });
      toast.success("Lab technician will arrive at your doorstep");
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Booking failed");
    } finally { setBooking(false); }
  };

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="animate-fade-up">
        <span className="tag-pill mb-3">Lab tests</span>
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">We come to you.</h1>
        <p className="text-[#5C6A5A] max-w-2xl mb-10">A certified technician visits your home, collects the sample, and your reports appear online — no queues, no paperwork.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-8">
        <div className="grid sm:grid-cols-2 gap-4">
          {tests.map((t, i) => (
            <button key={t.id} onClick={() => toggle(t.id)}
              data-testid={`test-${t.id}`}
              className={`text-left card-hover border rounded-[20px] p-6 transition animate-fade-up ${selected.includes(t.id) ? "border-[#2D4A22] bg-[#F2EFEB]" : "bg-white border-[#E5E3DC]"}`} style={{animationDelay: `${i*50}ms`}}>
              <div className="flex justify-between items-start">
                <h3 className="font-display text-lg font-semibold">{t.name}</h3>
                <span className="font-display text-lg font-bold text-[#D96C4E]">₹{t.price}</span>
              </div>
              <p className="text-sm text-[#5C6A5A] mt-2">{t.description}</p>
              <div className="flex gap-3 mt-4 text-xs text-[#5C6A5A]">
                <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {t.turnaround}</span>
                <span>· {t.prep}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E5E3DC] rounded-[24px] p-6 h-fit sticky top-24">
          <h3 className="font-display text-xl font-semibold mb-2 flex items-center gap-2"><Home className="w-5 h-5 text-[#2D4A22]" /> Home visit</h3>
          <p className="text-sm text-[#5C6A5A] mb-5">Pick a date, slot, and your address.</p>

          <div className="rounded-[16px] bg-[#F9F8F6] p-2 mb-4">
            <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)}
              disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))} data-testid="lab-calendar" />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {SLOTS.map(s => (
              <button key={s} onClick={() => setSlot(s)} data-testid={`lab-slot-${s}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${slot === s ? "bg-[#2D4A22] text-white" : "bg-[#F2EFEB] text-[#2C3D2A]"}`}>
                {s}
              </button>
            ))}
          </div>

          <textarea placeholder="Home address" rows={2} value={address} onChange={(e) => setAddress(e.target.value)}
            data-testid="lab-address"
            className="w-full bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 text-sm mb-3" />
          <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)}
            data-testid="lab-phone"
            className="w-full bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 text-sm" />

          <div className="flex justify-between mt-5 pt-5 border-t border-[#E5E3DC]">
            <span className="text-sm text-[#5C6A5A]">Total ({selected.length})</span>
            <span className="font-display text-2xl font-bold text-[#2D4A22]" data-testid="lab-total">₹{total}</span>
          </div>
          <button disabled={booking} onClick={confirm} data-testid="book-lab-button"
            className="w-full mt-4 bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full py-4 font-semibold transition disabled:opacity-60">
            {booking ? "Booking…" : "Book home visit"}
          </button>
        </div>
      </div>
    </div>
  );
}
