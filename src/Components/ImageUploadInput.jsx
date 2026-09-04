import React, { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import {
  FiImage,
  FiUploadCloud,
  FiCheckCircle,
  FiRefreshCw,
  FiX
} from "react-icons/fi";
import { uploadImageToImgBB } from "../utils/imageUpload";

const ImageUploadInput = ({
  value = "",
  onChange,
  label = "Photo *",
  name = "photo",
  required = true,
  placeholder = "https://images.unsplash.com/...",
  dropzoneText = "Click to upload or drag & drop image",
  subtext = "PNG, JPG, WEBP up to 10MB (ImgBB Cloud Hosted)",
  onUploadingChange,
}) => {
  const [photoUrl, setPhotoUrl] = useState(value);
  const [previewUrl, setPreviewUrl] = useState(value);
  const [isUploading, setIsUploading] = useState(false);
  const [inputMode, setInputMode] = useState("file"); // "file" | "url"
  const fileInputRef = useRef(null);

  useEffect(() => {
    setPhotoUrl(value || "");
    setPreviewUrl(value || "");
  }, [value]);

  const setUploadingState = (state) => {
    setIsUploading(state);
    if (onUploadingChange) {
      onUploadingChange(state);
    }
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (PNG, JPG, JPEG, WEBP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image size should be less than 10MB.");
      return;
    }

    // Instant local preview
    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
    setUploadingState(true);

    try {
      const hostedUrl = await uploadImageToImgBB(file);
      setPhotoUrl(hostedUrl);
      setPreviewUrl(hostedUrl);
      if (onChange) onChange(hostedUrl);
      toast.success("Image uploaded to ImgBB successfully!");
    } catch (err) {
      console.error("ImgBB upload failed:", err);
      toast.error("Failed to upload image to ImgBB. You can retry or switch to URL mode.");
      setPhotoUrl("");
    } finally {
      setUploadingState(false);
    }
  };

  const handleClear = () => {
    setPhotoUrl("");
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (onChange) onChange("");
  };

  const handleUrlChange = (e) => {
    const val = e.target.value;
    setPhotoUrl(val);
    setPreviewUrl(val);
    if (onChange) onChange(val);
  };

  return (
    <div>
      {/* Hidden input to ensure standard form submissions read value via e.target[name].value */}
      <input type="hidden" name={name} value={photoUrl} />

      {/* Header: Label & Mode Toggle */}
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5">
          <FiImage className="text-primary w-3.5 h-3.5" />
          {label}
        </label>
        <div className="flex items-center gap-1 text-xs">
          <button
            type="button"
            onClick={() => setInputMode("file")}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              inputMode === "file"
                ? "bg-primary text-white shadow-xs"
                : "text-base-content/60 hover:text-base-content bg-base-200"
            }`}
          >
            Upload File
          </button>
          <button
            type="button"
            onClick={() => setInputMode("url")}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              inputMode === "url"
                ? "bg-primary text-white shadow-xs"
                : "text-base-content/60 hover:text-base-content bg-base-200"
            }`}
          >
            Image URL
          </button>
        </div>
      </div>

      {inputMode === "file" ? (
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/*"
            className="hidden"
            id={`file-upload-${name}`}
          />

          {previewUrl || photoUrl ? (
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-base-200/70 border border-base-200">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-base-300 border border-base-300 shrink-0">
                <img
                  src={previewUrl || photoUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                {isUploading && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="loading loading-spinner loading-xs text-primary" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                {isUploading ? (
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-primary flex items-center gap-1.5">
                      <span className="loading loading-spinner loading-xs" />
                      Uploading to ImgBB...
                    </p>
                    <p className="text-[11px] text-base-content/60">
                      Processing your image
                    </p>
                  </div>
                ) : photoUrl ? (
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-success flex items-center gap-1">
                      <FiCheckCircle className="w-3.5 h-3.5" />
                      Uploaded to ImgBB
                    </p>
                    <p className="text-[11px] text-base-content/60 truncate font-mono">
                      {photoUrl}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-error font-medium">Upload failed. Click change to retry.</p>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="p-2 rounded-xl bg-base-100 hover:bg-base-300 text-base-content/80 hover:text-primary transition-colors border border-base-200 text-xs flex items-center gap-1"
                  title="Change image"
                >
                  <FiRefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Change</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isUploading}
                  className="p-2 rounded-xl bg-base-100 hover:bg-red-500/10 text-base-content/60 hover:text-red-500 transition-colors border border-base-200"
                  title="Remove image"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                if (file) {
                  handleFileSelect({ target: { files: [file] } });
                }
              }}
              className="group flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl border-2 border-dashed border-base-300 hover:border-primary bg-base-200/40 hover:bg-primary/5 cursor-pointer transition-all text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <FiUploadCloud className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-base-content">
                {dropzoneText}
              </p>
              <p className="text-[11px] text-base-content/50 mt-0.5">
                {subtext}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <input
            type="url"
            value={photoUrl}
            onChange={handleUrlChange}
            placeholder={placeholder}
            required={required}
            className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
          />
          {photoUrl && (
            <div className="mt-2 flex items-center gap-2 text-xs text-base-content/70">
              <img
                src={photoUrl}
                alt="Preview"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
                className="w-6 h-6 rounded-md object-cover border border-base-200"
              />
              <span className="truncate">URL preview active</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageUploadInput;
