import UploadZone from "@/components/UploadZone";
import { Sparkles } from "lucide-react";

export default function UploadPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="max-w-2xl space-y-3">
        <span className="neo-badge bg-[#FFE600]">
          <Sparkles className="w-3.5 h-3.5" />
          AI Style Studio
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Upload Photo &amp; Get Styled
        </h1>
        <p className="text-base text-neutral-700 font-medium">
          Upload a clear, well-lit photograph to receive personalized fashion,
          hairstyle, and color recommendations.
        </p>
      </div>

      <UploadZone />
    </div>
  );
}
