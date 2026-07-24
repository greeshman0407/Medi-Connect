import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff, MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";

export default function VideoRoom() {
  const { id } = useParams();
  const nav = useNavigate();
  const [appt, setAppt] = useState(null);
  const [muted, setMuted] = useState(false);
  const [camera, setCamera] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { who: "doctor", text: "Hello! Can you hear me okay?", time: "just now" },
  ]);
  const [msg, setMsg] = useState("");
  const [permissionError, setPermissionError] = useState(null);
  const [hasStream, setHasStream] = useState(false);
  const [errorType, setErrorType] = useState(null); // 'permission' | 'device-not-found' | 'other'

  useEffect(() => { api.get(`/appointments/${id}`).then(r => setAppt(r.data)).catch(() => toast.error("Not found")); }, [id]);

  // Local media (camera/mic) preview
  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const canvasRef = useRef(null);

  const requestCameraPermission = async () => {
    try {
      setPermissionError(null);
      setErrorType(null);
      
      // Test if camera devices are available first
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(d => d.kind === 'videoinput');
      
      if (videoDevices.length === 0) {
        setErrorType('device-not-found');
        setPermissionError('No camera found on this device');
        toast.error('No camera detected');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 },
          deviceId: videoDevices[0].deviceId 
        },
        audio: false // Try without audio first to isolate camera issues
      });
      
      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
        setHasStream(true);
        setPermissionError(null);
        setErrorType(null);
        toast.success('✓ Camera connected');
      }
    } catch (e) {
      console.error('Camera error:', e.name, e.message);
      
      if (e.name === 'NotAllowedError') {
        setErrorType('permission');
        setPermissionError('Camera access denied. Check browser permissions.');
      } else if (e.name === 'NotFoundError' || e.name === 'DevicesNotFoundError') {
        setErrorType('device-not-found');
        setPermissionError('No camera device found on this computer.');
      } else if (e.name === 'NotReadableError' || e.name === 'SecurityError') {
        setErrorType('other');
        setPermissionError('Camera is in use or unavailable.');
      } else {
        setErrorType('other');
        setPermissionError(e.message || 'Camera access failed');
      }
      
      setHasStream(false);
      toast.error(`Camera error: ${e.name}`);
    }
  };

  // Draw fallback canvas if no camera
  useEffect(() => {
    if (!hasStream && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      // Create a gradient test pattern
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#1E3316');
      gradient.addColorStop(1, '#0F1A0C');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw circle
      ctx.fillStyle = '#2D4A22';
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, 60, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw text
      ctx.fillStyle = '#5C6A5A';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Camera Preview', canvas.width / 2, canvas.height / 2 + 100);
    }
  }, [hasStream]);

  useEffect(() => {
    requestCameraPermission();
    return () => {
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const sendMsg = () => {
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { who: "me", text: msg, time: "now" }]);
    setMsg("");
    setTimeout(() => {
      setMessages(prev => [...prev, { who: "doctor", text: "Noted. I'll prescribe accordingly.", time: "now" }]);
    }, 1200);
  };

  // react to camera/muted toggles by enabling/disabling tracks
  useEffect(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const videoTracks = stream.getVideoTracks();
    const audioTracks = stream.getAudioTracks();
    videoTracks.forEach(t => t.enabled = camera);
    audioTracks.forEach(t => t.enabled = !muted);
  }, [camera, muted]);

  // Handle camera toggle
  const handleCameraToggle = () => {
    if (!hasStream && !camera) {
      // Trying to turn camera on but don't have permission yet
      requestCameraPermission();
    }
    setCamera(!camera);
  };

  if (!appt) return <div className="pt-32 px-6 text-[#5C6A5A]">Loading…</div>;

  return (
    <div className="pt-24 pb-10 px-4 lg:px-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A]">Video Consultation · Room {appt.room_id}</p>
          <h2 className="font-display text-2xl font-bold mt-1">{appt.doctor_name} <span className="text-[#5C6A5A] font-normal text-base">· {appt.doctor_specialty}</span></h2>
        </div>
        <span className="tag-pill" data-testid="call-status">● Live</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-4">
        <div className="relative rounded-[24px] overflow-hidden bg-[#0F1A0C] aspect-video shadow-[0_20px_40px_rgb(44,61,42,0.3)]">
          <img src="https://images.unsplash.com/photo-1758691463393-a2aa9900af8a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200" alt="" className={`w-full h-full object-cover transition ${camera ? "" : "blur-2xl opacity-40"}`} />
          <div className="absolute bottom-4 left-4 glass px-3 py-1.5 rounded-full text-white text-sm font-semibold bg-black/40">
            {appt.doctor_name}
          </div>
          <div className="absolute bottom-4 right-4 w-48 aspect-video rounded-2xl overflow-hidden border-2 border-white/30 bg-[#1E3316] flex items-center justify-center">
            {camera ? (
              <>
                {hasStream ? (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                    data-testid="local-video"
                  />
                ) : (
                  <canvas
                    ref={canvasRef}
                    width="240"
                    height="135"
                    className="w-full h-full"
                    data-testid="camera-preview-canvas"
                  />
                )}
                {!hasStream && permissionError && (
                  <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-3 space-y-2">
                    <p className="text-yellow-400 text-xs font-semibold text-center">⚠ {
                      errorType === 'permission' ? 'Permission Denied' :
                      errorType === 'device-not-found' ? 'No Camera Found' :
                      'Camera Error'
                    }</p>
                    <p className="text-white/60 text-xs text-center leading-tight">{permissionError}</p>
                    <button
                      onClick={requestCameraPermission}
                      className="bg-[#2D4A22] hover:bg-[#1E3316] text-white px-2 py-1 rounded text-xs mt-2 transition"
                    >
                      Retry
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-white/70 text-xs">Camera off</div>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 p-6 flex justify-center gap-3">
            <ControlBtn onClick={() => setMuted(!muted)} active={muted} icon={muted ? MicOff : Mic} testid="mute-button" />
            <ControlBtn onClick={handleCameraToggle} active={!camera} icon={camera ? VideoIcon : VideoOff} testid="camera-button" />
            <ControlBtn onClick={() => setChatOpen(!chatOpen)} active={chatOpen} icon={MessageSquare} testid="chat-toggle-button" />
            <button onClick={() => { toast.success("Call ended"); nav("/dashboard"); }}
              data-testid="end-call-button"
              className="w-14 h-14 rounded-full bg-[#D96C4E] hover:bg-[#C05A3D] flex items-center justify-center text-white transition hover:scale-105">
              <PhoneOff className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#E5E3DC] rounded-[24px] p-5 flex flex-col h-[560px]">
          <h4 className="font-display text-lg font-semibold mb-3">Consultation chat</h4>
          <div className="flex-1 overflow-y-auto space-y-3 pr-1" data-testid="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.who === "me" ? "ml-auto bg-[#2D4A22] text-white" : "bg-[#F2EFEB] text-[#2C3D2A]"}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <input value={msg} onChange={(e) => setMsg(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMsg()}
              data-testid="chat-input"
              placeholder="Type a message…"
              className="flex-1 bg-[#F9F8F6] border border-[#E5E3DC] rounded-full px-4 py-2 text-sm focus:outline-none" />
            <button onClick={sendMsg} data-testid="chat-send" className="w-10 h-10 rounded-full bg-[#2D4A22] text-white flex items-center justify-center hover:bg-[#1E3316]">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const ControlBtn = ({ onClick, active, icon: Icon, testid }) => (
  <button onClick={onClick} data-testid={testid}
    className={`w-14 h-14 rounded-full flex items-center justify-center transition hover:scale-105 ${active ? "bg-white/90 text-[#2D4A22]" : "bg-black/50 text-white backdrop-blur-xl"}`}>
    <Icon className="w-5 h-5" />
  </button>
);
