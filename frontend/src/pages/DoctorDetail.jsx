import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Calendar } from "@/components/ui/calendar";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Star, MapPin, Video, CheckCircle2 } from "lucide-react";

export default function DoctorDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState(new Date());
  const [slot, setSlot] = useState(null);
  const [booking, setBooking] = useState(false);

  useEffect(() => { api.get(`/doctors/${id}`).then(r => setDoctor(r.data)); }, [id]);

  const book = async () => {
    if (!user) return nav("/login");
    if (!slot) return toast.error("Pick a time slot");
    setBooking(true);
    try {
      const dateStr = date.toISOString().split("T")[0];
      const { data } = await api.post("/appointments", {
        doctor_id: doctor.id, date: dateStr, time: slot, mode: "video",
      });
      toast.success("Appointment confirmed");
      nav(`/video/${data.id}`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not book");
    } finally { setBooking(false); }
  };

  if (!doctor) return <div className="pt-32 px-6 text-[#5C6A5A]">Loading…</div>;

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 bg-white border border-[#E5E3DC] rounded-[24px] p-8 animate-fade-up">
          <img src={doctor.image} alt={doctor.name} className="w-full h-64 object-cover rounded-[20px]" />
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A] mt-5">{doctor.specialty}</p>
          <h1 className="font-display text-3xl font-bold mt-1">{doctor.name}</h1>
          <div className="flex items-center gap-4 mt-3 text-sm text-[#5C6A5A]">
            <span className="inline-flex items-center gap-1"><Star className="w-4 h-4 fill-[#EAB308] text-[#EAB308]" /> {doctor.rating}</span>
            <span>{doctor.experience} yrs exp</span>
          </div>
          <p className="text-[#5C6A5A] mt-5 leading-relaxed">{doctor.bio}</p>
          <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#E5E3DC]">
            <div className="text-xs text-[#5C6A5A]">
              <p className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {doctor.clinic}</p>
              <p className="mt-1">{doctor.distance_km} km · {doctor.city}</p>
            </div>
            <p className="font-display text-2xl font-bold text-[#2D4A22]">₹{doctor.fee}</p>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white border border-[#E5E3DC] rounded-[24px] p-8 animate-fade-up delay-100">
          <span className="tag-pill mb-3">Book consultation</span>
          <h2 className="font-display text-2xl font-bold mb-6">Pick a date & time</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-[20px] bg-[#F9F8F6] p-3">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(d) => d && setDate(d)}
                disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))}
                data-testid="appointment-calendar"
              />
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A] mb-3">Available slots</p>
              <div className="grid grid-cols-3 gap-2">
                {doctor.available_slots.map(s => (
                  <button key={s} onClick={() => setSlot(s)}
                    data-testid={`slot-${s}`}
                    className={`px-3 py-2 rounded-full text-sm font-semibold border transition ${slot === s ? "bg-[#2D4A22] text-white border-[#2D4A22]" : "bg-white border-[#E5E3DC] hover:bg-[#F2EFEB]"}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="mt-6 p-4 bg-[#F2EFEB] rounded-[16px] text-sm">
                <p className="flex items-center gap-2 text-[#2D4A22] font-semibold"><Video className="w-4 h-4" /> Video consultation</p>
                <p className="text-[#5C6A5A] mt-1 text-xs">Secure link generated upon booking.</p>
              </div>
              <button disabled={booking || !slot} onClick={book}
                data-testid="book-appointment-button"
                className="mt-6 w-full bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full py-4 font-semibold transition disabled:opacity-60 inline-flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> {booking ? "Booking…" : "Confirm booking"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
