import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { Search, Plus } from "lucide-react";

export default function Pharmacy() {
  const [meds, setMeds] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const { addItem } = useCart();

  useEffect(() => { api.get("/medicines").then(r => setMeds(r.data)); }, []);

  const cats = ["All", ...new Set(meds.map(m => m.category))];
  const filtered = meds.filter(m =>
    (cat === "All" || m.category === cat) &&
    m.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="animate-fade-up">
        <span className="tag-pill mb-3">Pharmacy</span>
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">Medicines, delivered calmly.</h1>
        <p className="text-[#5C6A5A] max-w-2xl mb-8">Browse verified brands and add to cart. Prescriptions uploaded at checkout when required.</p>
      </div>

      <div className="flex gap-3 mb-6 items-center">
        <div className="flex items-center gap-3 bg-white border border-[#E5E3DC] rounded-full px-5 py-3 flex-1">
          <Search className="w-4 h-4 text-[#5C6A5A]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search medicines"
            data-testid="medicine-search"
            className="bg-transparent outline-none w-full text-sm" />
        </div>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)}
            data-testid={`category-${c.replace(/\s+/g,"-").toLowerCase()}`}
            className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${cat === c ? "bg-[#2D4A22] text-white" : "bg-white border border-[#E5E3DC] text-[#2C3D2A] hover:bg-[#F2EFEB]"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((m, i) => (
          <div key={m.id} className="card-hover bg-white border border-[#E5E3DC] rounded-[24px] p-5 flex flex-col animate-fade-up" style={{animationDelay: `${i*50}ms`}}
            data-testid={`medicine-card-${m.id}`}>
            <div className="bg-[#F2EFEB] rounded-[16px] h-36 flex items-center justify-center mb-4 overflow-hidden">
              <img src={m.image} alt={m.name} className="h-full w-full object-cover" />
            </div>
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A]">{m.category}</p>
            <h3 className="font-display text-base font-semibold mt-1 line-clamp-2">{m.name}</h3>
            <p className="text-xs text-[#5C6A5A] mt-1">{m.brand}</p>
            <div className="flex items-end justify-between mt-4 pt-4 border-t border-[#E5E3DC]">
              <div>
                <p className="font-display text-xl font-bold text-[#2D4A22]">₹{m.price}</p>
                <p className="text-xs text-[#5C6A5A] line-through">₹{m.mrp}</p>
              </div>
              <button onClick={() => { addItem(m); toast.success("Added to cart"); }}
                data-testid={`add-to-cart-${m.id}`}
                className="w-10 h-10 rounded-full bg-[#D96C4E] hover:bg-[#C05A3D] text-white flex items-center justify-center transition hover:scale-105">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {m.prescription_required && <span className="tag-pill mt-3 bg-[#EAB308]/20 text-[#7A5A05]">Rx required</span>}
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-full bg-[#F2EFEB] rounded-[24px] p-10 text-center text-[#5C6A5A]">No items found.</div>}
      </div>
    </div>
  );
}
