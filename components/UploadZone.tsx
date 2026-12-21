"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone, FileRejection } from "react-dropzone";
import {
  UploadCloud,
  X,
  RefreshCw,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  ClothingCategory,
  FashionPreference,
  Occasion,
  StylePreferences,
} from "@/lib/types";
import { COLOR_OPTIONS } from "@/lib/mock-data";
import { analyzeStyleFromPhoto } from "@/lib/style-analysis";
import { useApp } from "@/lib/app-context";
import { formatFileSize } from "@/lib/utils";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const CATEGORIES: ClothingCategory[] = [
  "Unisex / Gender-Neutral",
  "Womenswear",
  "Menswear",
  "All",
];

const OCCASIONS: Occasion[] = [
  "Casual",
  "College",
  "Office",
  "Party",
  "Wedding",
];

const FASHION_STYLES: FashionPreference[] = [
  "Casual",
  "Formal",
  "Streetwear",
  "Traditional",
  "Minimalist",
];

export default function UploadZone() {
  const router = useRouter();
  const { setAnalysisResult, addToast } = useApp();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [fileSize, setFileSize] = useState<number>(0);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const [preferences, setPreferences] = useState<StylePreferences>({
    category: "Unisex / Gender-Neutral",
    occasion: "Casual",
    fashionStyle: "Streetwear",
    preferredColors: ["Yellow", "Electric Blue"],
  });

  const simulateUploadProgress = () => {
    setUploadProgress(15);
    const timer = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
    }, 120);
  };

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      setErrorMsg(null);

      if (rejectedFiles.length > 0) {
        const firstError = rejectedFiles[0].errors[0];
        if (firstError?.code === "file-too-large") {
          setErrorMsg("File is too large. Maximum allowed size is 10 MB.");
        } else if (firstError?.code === "file-invalid-type") {
          setErrorMsg("Unsupported format. Please upload JPG, JPEG, PNG, or WEBP.");
        } else {
          setErrorMsg(firstError?.message || "Invalid file selected.");
        }
        return;
      }

      const file = acceptedFiles[0];
      if (!file) return;

      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
      setFileName(file.name);
      setFileSize(file.size);
      simulateUploadProgress();

      addToast({
        title: "Photo Ready",
        description: `${file.name} (${formatFileSize(file.size)})`,
        type: "success",
      });
    },
    [addToast]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxSize: MAX_FILE_SIZE,
    multiple: false,
    noClick: Boolean(previewUrl),
  });

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    setFileName("");
    setFileSize(0);
    setUploadProgress(0);
    setErrorMsg(null);
  };

  const toggleColor = (colorName: string) => {
    setPreferences((prev) => {
      const exists = prev.preferredColors.includes(colorName);
      return {
        ...prev,
        preferredColors: exists
          ? prev.preferredColors.filter((c) => c !== colorName)
          : [...prev.preferredColors, colorName],
      };
    });
  };

  const handleAnalyze = async () => {
    if (!previewUrl) {
      setErrorMsg("Please upload a photograph first.");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeStyleFromPhoto(previewUrl, preferences);
      setAnalysisResult(result, fileName);
      addToast({
        title: "Style Analysis Complete!",
        description: "Your personalized outfits & hairstyles are ready.",
        type: "success",
      });
      router.push("/results");
    } catch {
      addToast({
        title: "Analysis Failed",
        description: "Please try again.",
        type: "error",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Dropzone & Preview */}
      <div className="lg:col-span-6 space-y-4">
        <div className="neo-card p-6 bg-white">
          <div className="mb-4">
            <span className="neo-badge bg-[#FFE600] mb-2">Step 1 • Photo</span>
            <h2 className="text-2xl font-black">Upload Your Photograph</h2>
            <p className="text-sm text-neutral-700 mt-1">
              Upload a clear, well-lit photograph to receive personalized fashion
              recommendations.
            </p>
          </div>

          <div
            {...getRootProps()}
            className={`border-[2.5px] border-dashed border-[#0F0F0F] rounded-2xl p-6 text-center transition-colors ${
              isDragActive
                ? "bg-[#FFE600]/40"
                : previewUrl
                ? "bg-[#FFFDF5]"
                : "bg-[#FFFDF5] hover:bg-[#C8A2FF]/20 cursor-pointer"
            }`}
          >
            <input {...getInputProps()} />

            {!previewUrl ? (
              <div className="py-10 space-y-4">
                <div className="w-16 h-16 mx-auto bg-[#C8A2FF] border-[2.5px] border-[#0F0F0F] rounded-2xl shadow-[4px_4px_0px_#0F0F0F] flex items-center justify-center">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-black text-lg">
                    {isDragActive
                      ? "Drop your photo right here!"
                      : "Drag & drop your photo here"}
                  </p>
                  <p className="text-xs text-neutral-600 mt-1">
                    Supports JPG, JPEG, PNG, WEBP • Max 10 MB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={open}
                  className="neo-btn bg-[#FFE600] px-5 py-2.5 text-sm"
                >
                  Browse Files
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden border-[2.5px] border-[#0F0F0F] bg-white max-h-80 mx-auto">
                  <img
                    src={previewUrl}
                    alt="Uploaded preview"
                    className="w-full h-72 object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    aria-label="Remove uploaded image"
                    className="absolute top-3 right-3 neo-btn bg-[#FF6B6B] text-white p-2"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Upload Progress */}
                <div className="text-left space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="truncate max-w-[220px]">{fileName}</span>
                    <span className="flex items-center gap-1">
                      {uploadProgress === 100 && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-700" />
                      )}
                      {formatFileSize(fileSize)} • {uploadProgress}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-neutral-200 border-2 border-[#0F0F0F] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#86EFAC] transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-center pt-1">
                  <button
                    type="button"
                    onClick={open}
                    className="neo-btn bg-white px-4 py-2 text-xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Replace Photo
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="neo-btn bg-[#FF6B6B] text-white px-4 py-2 text-xs"
                  >
                    <X className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mt-4 bg-[#FF6B6B] text-white border-2 border-[#0F0F0F] rounded-xl p-3 flex items-center gap-2 text-sm font-bold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right: Optional Preferences */}
      <div className="lg:col-span-6 space-y-5">
        <div className="neo-card p-6 bg-white space-y-6">
          <div>
            <span className="neo-badge bg-[#C8A2FF] mb-2">
              Step 2 • Preferences (Optional)
            </span>
            <h2 className="text-2xl font-black">Customize Your Vibe</h2>
            <p className="text-sm text-neutral-700 mt-1">
              You are in control. We never assume your gender, body shape, or
              identity from your photo.
            </p>
          </div>

          {/* Clothing Category */}
          <div className="space-y-2">
            <label className="block text-xs font-black uppercase tracking-wider">
              Gender Presentation / Preferred Clothing Category
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {CATEGORIES.map((cat) => {
                const active = preferences.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setPreferences((p) => ({ ...p, category: cat }))
                    }
                    className={`px-3 py-2.5 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#FFE600] shadow-[3px_3px_0px_#0F0F0F]"
                        : "bg-[#FFFDF5] hover:bg-neutral-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Occasion */}
          <div className="space-y-2">
            <label className="block text-xs font-black uppercase tracking-wider">
              Occasion
            </label>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((occ) => {
                const active = preferences.occasion === occ;
                return (
                  <button
                    key={occ}
                    type="button"
                    onClick={() =>
                      setPreferences((p) => ({ ...p, occasion: occ }))
                    }
                    className={`px-3.5 py-2 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#3B82F6] text-white shadow-[3px_3px_0px_#0F0F0F]"
                        : "bg-[#FFFDF5] hover:bg-neutral-100"
                    }`}
                  >
                    {occ}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fashion Preference */}
          <div className="space-y-2">
            <label className="block text-xs font-black uppercase tracking-wider">
              Fashion Preference
            </label>
            <div className="flex flex-wrap gap-2">
              {FASHION_STYLES.map((style) => {
                const active = preferences.fashionStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() =>
                      setPreferences((p) => ({ ...p, fashionStyle: style }))
                    }
                    className={`px-3.5 py-2 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#C8A2FF] shadow-[3px_3px_0px_#0F0F0F]"
                        : "bg-[#FFFDF5] hover:bg-neutral-100"
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Colors */}
          <div className="space-y-2">
            <label className="block text-xs font-black uppercase tracking-wider">
              Preferred Colors
            </label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((c) => {
                const active = preferences.preferredColors.includes(c.name);
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => toggleColor(c.name)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-[#0F0F0F] text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#86EFAC] shadow-[2px_2px_0px_#0F0F0F]"
                        : "bg-white hover:bg-neutral-100"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#0F0F0F]"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Analyze Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="neo-btn bg-[#FFE600] w-full py-3.5 text-base disabled:opacity-60"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing Your Style...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyze My Style</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
