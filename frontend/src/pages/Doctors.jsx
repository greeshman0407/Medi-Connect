import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useSearchParams, Link } from "react-router-dom";
import { Star, MapPin, Search, Video } from "lucide-react";

const SPECIALTIES = ["All", "General Physician", "Cardiologist", "Dermatologist", "Neurologist", "Pediatrician", "Orthopedic", "Psychiatrist", "ENT"];

export default function Doctors() {
  const [params, setParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [q, setQ] = useState("");
  const specialty = params.get("specialty") || "All";

  useEffect(() => {
    const s = specialty === "All" ? "" : specialty;
    api.get("/doctors", { params: s ? { specialty: s } : {} }).then(r => setDoctors(r.data));
  }, [specialty]);

  const filtered = doctors.filter(d => d.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="animate-fade-up">
        <span className="tag-pill mb-3">Find doctors</span>
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">Verified specialists near you.</h1>
        <p className="text-[#5C6A5A] max-w-2xl mb-8">Search by specialty, see availability, and consult over video without leaving home.</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center gap-3 bg-white border border-[#E5E3DC] rounded-full px-5 py-3 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-[#5C6A5A]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search doctors by name"
            data-testid="doctor-search"
            className="bg-transparent outline-none w-full text-sm" />
        </div>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {SPECIALTIES.map(s => (
          <button key={s} onClick={() => setParams(s === "All" ? {} : { specialty: s })}
            data-testid={`specialty-${s.replace(/\s+/g,"-").toLowerCase()}`}
            className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${specialty === s ? "bg-[#2D4A22] text-white" : "bg-white border border-[#E5E3DC] text-[#2C3D2A] hover:bg-[#F2EFEB]"}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((d, i) => (
          <Link key={d.id} to={`/doctors/${d.id}`}
            data-testid={`doctor-card-${d.id}`}
            className={`card-hover bg-white border border-[#E5E3DC] rounded-[24px] p-6 flex flex-col gap-4 animate-fade-up`} style={{animationDelay: `${i*60}ms`}}>
            <div className="flex gap-4">
              <img src={d.image} alt={d.name} className="w-20 h-20 rounded-2xl object-cover" />
              <div className="flex-1">
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A]">{d.specialty}</p>
                <h3 className="font-display text-xl font-semibold mt-1">{d.name}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-[#5C6A5A]">
                  <span className="inline-flex items-center gap-1"><Star className="w-3 h-3 fill-[#EAB308] text-[#EAB308]" /> {d.rating}</span>
                  <span>{d.experience} yrs</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-[#5C6A5A] leading-relaxed line-clamp-2">{d.bio}</p>
            <div className="flex items-center justify-between text-xs text-[#5C6A5A] pt-3 border-t border-[#E5E3DC]">
              <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {d.distance_km} km away</span>
              <span className="font-display text-lg font-bold text-[#2D4A22]">₹{d.fee}</span>
            </div>
            <div className="flex gap-2">
              <span className="tag-pill"><Video className="w-3 h-3" /> Video</span>
              <span className="tag-pill">Today</span>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full bg-[#F2EFEB] rounded-[24px] p-10 text-center text-[#5C6A5A]">No doctors match your search.</div>
        )}
      </div>
    </div>
  );
}
