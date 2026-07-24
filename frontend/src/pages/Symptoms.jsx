import { useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { Sparkles, ArrowUpRight, AlertTriangle } from "lucide-react";

export default function Symptoms() {
  const [symptoms, setSymptoms] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = async (e) => {
    e.preventDefault();
    if (symptoms.trim().length < 6) return toast.error("Please describe your symptoms in more detail.");
    setLoading(true); setResult(null);
    try {
      const { data } = await api.post("/symptoms/analyze", {
        symptoms, age: age ? Number(age) : undefined, gender: gender || undefined,
      });
      setResult(data);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not analyze. Try again.");
    } finally { setLoading(false); }
  };

  const urgencyColor = {
    Low: "bg-[#C2D5C4] text-[#2D4A22]",
    Medium: "bg-[#EAB308]/30 text-[#92400E]",
    High: "bg-[#D96C4E]/30 text-[#9B2F1D]",
  }[result?.urgency] || "bg-[#F2EFEB] text-[#5C6A5A]";

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-5xl mx-auto">
      <div className="animate-fade-up">
        <span className="tag-pill mb-3">Symptom AI</span>
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">Tell us what you feel.</h1>
        <p className="text-[#5C6A5A] mb-10 max-w-2xl">Our AI will suggest possible reasons and the right specialist. This is guidance — not a diagnosis.</p>
      </div>

      <form onSubmit={analyze} className="bg-white border border-[#E5E3DC] rounded-[24px] p-6 lg:p-8 shadow-[0_8px_30px_rgb(44,61,42,0.04)] animate-fade-up delay-100" data-testid="symptom-form">
        <textarea
          value={symptoms} onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g. Fever for 2 days, sore throat, mild headache and body ache..."
          rows={5} data-testid="symptom-input"
          className="w-full bg-[#F9F8F6] border border-[#E5E3DC] rounded-[16px] px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C2D5C4] focus:border-[#2D4A22] resize-none" />
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)}
            data-testid="symptom-age"
            className="bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#C2D5C4]" />
          <select value={gender} onChange={(e) => setGender(e.target.value)}
            data-testid="symptom-gender"
            className="bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#C2D5C4]">
            <option value="">Gender (optional)</option>
            <option>Female</option><option>Male</option><option>Other</option>
          </select>
          <button type="submit" disabled={loading} data-testid="symptom-submit"
            className="bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full font-semibold transition disabled:opacity-60 inline-flex items-center justify-center gap-2 px-6 py-3">
            <Sparkles className="w-4 h-4" /> {loading ? "Analyzing…" : "Analyze with AI"}
          </button>
        </div>
      </form>

      {loading && (
        <div className="mt-10 animate-pulse-slow">
          <div className="h-40 rounded-[24px] bg-[#F2EFEB]" />
        </div>
      )}

      {result && (
        <div className="mt-10 animate-fade-up" data-testid="symptom-result">
          <div className="bg-[#2D4A22] text-white rounded-[24px] p-8 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#D96C4E]/30 blur-3xl" />
            <div className="relative flex items-start justify-between gap-4 flex-wrap">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-white/60 mb-3">AI Analysis</p>
                <p className="font-display text-2xl leading-snug">{result.analysis}</p>
              </div>
              <span className={`inline-flex items-center gap-1 px-4 py-2 rounded-full font-semibold text-sm ${urgencyColor}`} data-testid="urgency-badge">
                <AlertTriangle className="w-4 h-4" /> {result.urgency} urgency
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white border border-[#E5E3DC] rounded-[24px] p-6">
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A] mb-3">Possible conditions</p>
              <ul className="space-y-2">
                {result.possible_conditions.map(c => (
                  <li key={c} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#D96C4E]" />
                    <span className="font-medium">{c}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5C6A5A] mt-5 italic">These are not diagnoses. Please consult a doctor.</p>
            </div>

            <div className="bg-[#F2EFEB] rounded-[24px] p-6 flex flex-col">
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A] mb-3">Recommended specialist</p>
              <p className="font-display text-3xl font-bold mb-5">{result.recommended_specialty}</p>
              <Link to={`/doctors?specialty=${encodeURIComponent(result.recommended_specialty)}`} data-testid="find-specialist-button"
                className="mt-auto inline-flex items-center gap-2 bg-[#2D4A22] hover:bg-[#1E3316] text-white rounded-full px-6 py-3 font-semibold w-fit">
                Find nearby doctors <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
