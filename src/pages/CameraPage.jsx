import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, Sparkles, VideoOff, Upload, Trash2, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function CameraPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  const [error, setError] = useState('');

  const startCamera = async () => {
    setError('');
    setSnapshot(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch {
      setError('Camera access was denied or unavailable. Please allow camera permissions or upload a photo.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, [stream]);

  const takeSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    setSnapshot(canvas.toDataURL('image/png'));
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setSnapshot(URL.createObjectURL(file));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <PageHeader
        badge="Virtual Fashion Studio"
        badgeBg="bg-[#A78BFA]"
        title="STYLE CAMERA"
        subtitle="Use your live webcam or upload a photo to preview your look in our fashion studio."
      />

      <div className="bg-[#C4F53B] border-[3px] border-[#171717] rounded-2xl p-4 flex items-center gap-3 shadow-[4px_4px_0px_0px_#171717]">
        <Info className="w-5 h-5 shrink-0" />
        <p className="text-xs sm:text-sm font-bold">
          Prototype Note: Actual AI computer-vision analysis is simulated on the frontend. Photos
          stay 100% local in your browser.
        </p>
      </div>

      <div className="brutal-card bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="w-full h-80 sm:h-96 bg-[#171717] rounded-2xl border-[3px] border-[#171717] overflow-hidden flex items-center justify-center relative">
            {snapshot ? (
              <img src={snapshot} alt="Captured look" className="w-full h-full object-cover" />
            ) : stream ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center text-neutral-300 p-6 space-y-2">
                <VideoOff className="w-10 h-10 mx-auto text-[#C4F53B]" />
                <p className="font-display font-bold">Camera Studio Ready</p>
                {error && <p className="text-xs text-[#FF789A] max-w-sm mx-auto">{error}</p>}
              </div>
            )}
          </div>
          <canvas ref={canvasRef} className="hidden" />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />

          <div className="flex flex-wrap gap-3">
            {!stream ? (
              <button onClick={startCamera} className="brutal-btn bg-[#C4F53B] text-sm">
                <Camera className="w-4 h-4" /> Start Camera
              </button>
            ) : (
              <>
                <button onClick={takeSnapshot} className="brutal-btn bg-[#C4F53B] text-sm">
                  <Sparkles className="w-4 h-4" /> Capture Photo
                </button>
                <button onClick={stopCamera} className="brutal-btn bg-[#FF789A] text-sm">
                  Stop Camera
                </button>
              </>
            )}

            <button onClick={() => fileRef.current?.click()} className="brutal-btn bg-[#A78BFA] text-sm">
              <Upload className="w-4 h-4" /> Upload Image
            </button>

            {snapshot && (
              <>
                <button onClick={startCamera} className="brutal-btn bg-white text-sm">
                  <RefreshCw className="w-4 h-4" /> Retake Photo
                </button>
                <button onClick={() => setSnapshot(null)} className="brutal-btn bg-white text-sm">
                  <Trash2 className="w-4 h-4" /> Clear Photo
                </button>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FFF9EF] border-[3px] border-[#171717] rounded-2xl p-6 space-y-4">
          <h2 className="font-display font-bold text-2xl">Simulated Studio Read</h2>
          {snapshot ? (
            <div className="space-y-3">
              <div className="p-3 bg-[#C4F53B] border-2 border-[#171717] rounded-xl font-display font-bold text-sm">
                ✓ Photo Captured Locally
              </div>
              <div className="p-3 bg-white border-2 border-[#171717] rounded-xl text-sm font-medium">
                <strong>Suggested Shades:</strong> Electric Lilac (#A78BFA), Warm Cream (#FFF9EF)
              </div>
              <div className="p-3 bg-white border-2 border-[#171717] rounded-xl text-sm font-medium">
                <strong>Recommended Cut:</strong> Structured Blazer + Wide-Leg Trousers
              </div>
            </div>
          ) : (
            <p className="text-sm font-medium text-neutral-600">
              Start your camera or upload a photo to preview your look and see simulated styling
              suggestions.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
