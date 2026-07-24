import { useState, useRef, useEffect } from "react";
import { AlertCircle, CheckCircle, Wifi, X } from "lucide-react";

export default function CameraDiagnostics() {
  const [status, setStatus] = useState({
    permissions: null,
    devices: null,
    stream: null,
    message: "Starting diagnostics...",
  });
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    runDiagnostics();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const runDiagnostics = async () => {
    try {
      setStatus(s => ({ ...s, message: "Checking browser support..." }));

      // Check if getUserMedia is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus(s => ({
          ...s,
          message: "❌ getUserMedia not supported in this browser",
        }));
        return;
      }

      // List devices
      setStatus(s => ({ ...s, message: "Detecting camera devices..." }));
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(d => d.kind === 'videoinput');
      const audioDevices = devices.filter(d => d.kind === 'audioinput');

      if (videoDevices.length === 0) {
        setStatus(s => ({
          ...s,
          devices: { video: 0, audio: audioDevices.length },
          message: "❌ No camera device found. Check if camera is plugged in.",
        }));
        return;
      }

      setStatus(s => ({
        ...s,
        devices: { video: videoDevices.length, audio: audioDevices.length },
        message: `✓ Found ${videoDevices.length} camera(s), requesting access...`,
      }));

      // Request camera access
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: videoDevices[0].deviceId },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        setStatus(s => ({
          ...s,
          permissions: "granted",
          stream: "active",
          message: "✅ Camera working! Your camera is functional.",
        }));
      } catch (e) {
        if (e.name === "NotAllowedError") {
          setStatus(s => ({
            ...s,
            permissions: "denied",
            message: `❌ Camera permission denied: ${e.message}. 
            
CHECK BROWSER SETTINGS:
1. Click the lock icon in URL bar
2. Look for "Camera" permission
3. Change from "Block" to "Allow"
4. Reload this page`,
          }));
        } else if (e.name === "NotReadableError") {
          setStatus(s => ({
            ...s,
            permissions: "error",
            message: `❌ Camera is in use by another app: ${e.message}. 
            
SOLUTION:
1. Close other apps using camera (Zoom, Teams, etc.)
2. Reload this page`,
          }));
        } else {
          setStatus(s => ({
            ...s,
            permissions: "error",
            message: `❌ Camera error (${e.name}): ${e.message}`,
          }));
        }
      }
    } catch (e) {
      setStatus(s => ({
        ...s,
        message: `❌ Unexpected error: ${e.message}`,
      }));
    }
  };

  return (
    <div className="pt-24 pb-10 px-4 lg:px-10 max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold mb-2">Camera Diagnostics</h1>
      <p className="text-[#5C6A5A] mb-6">Testing your camera and permissions</p>

      <div className="space-y-4">
        {/* Camera Preview */}
        <div className="bg-[#0F1A0C] rounded-2xl overflow-hidden aspect-video mb-6">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        </div>

        {/* Status Message */}
        <div className={`p-4 rounded-xl whitespace-pre-wrap text-sm font-mono ${
          status.message?.includes('✅') ? 'bg-green-900/20 text-green-600 border border-green-600/30' :
          status.message?.includes('❌') ? 'bg-red-900/20 text-red-400 border border-red-600/30' :
          'bg-blue-900/20 text-blue-400 border border-blue-600/30'
        }`}>
          {status.message}
        </div>

        {/* Device Info */}
        {status.devices && (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-xs text-[#5C6A5A] mb-1">Camera Devices</p>
              <p className="text-2xl font-bold text-white">{status.devices.video}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-xs text-[#5C6A5A] mb-1">Audio Devices</p>
              <p className="text-2xl font-bold text-white">{status.devices.audio}</p>
            </div>
          </div>
        )}

        {/* Troubleshooting Guide */}
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" /> Troubleshooting Guide
          </h3>
          <ol className="space-y-2 text-sm text-[#5C6A5A] list-decimal list-inside">
            <li>Make sure camera is physically connected</li>
            <li>Close other apps using camera (Zoom, Teams, etc.)</li>
            <li>Check browser camera permissions in settings</li>
            <li>Allow camera access when browser asks</li>
            <li>Restart browser if issues persist</li>
            <li>Try a different browser (Chrome/Firefox/Safari)</li>
          </ol>
        </div>

        {/* Retry Button */}
        <button
          onClick={runDiagnostics}
          className="w-full py-3 bg-[#2D4A22] hover:bg-[#1E3316] text-white rounded-xl font-semibold transition"
        >
          Re-run Diagnostics
        </button>
      </div>
    </div>
  );
}
