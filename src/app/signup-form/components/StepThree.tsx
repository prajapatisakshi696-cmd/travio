"use client";
import { useState } from "react";
import { FiUpload, FiFile } from "react-icons/fi";
import { StepProps } from "../type/type";
 
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = [".jpg", ".jpeg", ".png", ".pdf"];
 
export default function StepThree({ userData, onNext }: StepProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(
    userData.identityVerification || null
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);
 
  const validateAndSetFile = (file: File) => {
    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    if (!ACCEPTED_TYPES.includes(ext)) {
      setErrorMessage("Only JPG, PNG, or PDF files are supported");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("File size must be less than 5MB");
      return;
    }
    setErrorMessage("");
    setSelectedFile(file);
  };
 
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSetFile(file);
  };
 
  /* Drag & drop handlers */
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
 
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
 
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetFile(file);
  };
 
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    if (!selectedFile) {
      setErrorMessage("Please upload a government ID or passport");
      return;
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      setErrorMessage("File size must be less than 5MB");
      return;
    }
 
    setErrorMessage("");
    console.log({ selectedFile });
    onNext({ identityVerification: selectedFile });
  };
 
  return (
    <>
      <h2 className="mb-1 text-center text-2xl font-bold text-[#173F4B]">
        Identity Verification <span className="text-red-500">*</span>
      </h2>
      <p className="mt-3 text-center text-sm text-gray-600">
        Verify your identity to ensure the security of your account.
      </p>
      <p className="mb-6 text-center text-sm text-gray-600">
        We only store your documents securely and never share them publicly.
      </p>
 
      <form onSubmit={handleSubmit}>
        {/* Upload / Drag & Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition ${
            isDragging
              ? "border-[#173F4B] bg-[#173F4B]/5"
              : "border-gray-300 bg-[#EAF5F3]"
          }`}
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center">
            <FiUpload className={`text-4xl ${isDragging ? "text-[#173F4B]" : "text-gray-400"}`} />
          </div>
          <h3 className="mb-2 text-base font-semibold text-gray-800">
            Upload Government ID or Passport
          </h3>
          <p className="mb-2 text-xs text-gray-500">
            Drag and drop your file here, or{" "}
            <label className="cursor-pointer font-medium text-[#173F4B] hover:underline">
              browse file
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </p>
 
          {selectedFile && (
            <div className="mt-4 flex w-full items-center justify-between gap-3 rounded-lg bg-white p-3 shadow-sm">
              <div className="flex items-center gap-3 text-left">
                <FiFile className="shrink-0 text-xl text-[#173F4B]" />
                <div>
                  <p className="break-all text-sm font-medium text-gray-800">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="shrink-0 text-xl text-gray-400 transition hover:text-gray-600"
                aria-label="Remove file"
              >
                ×
              </button>
            </div>
          )}
 
          <p className="mt-4 text-xs text-gray-500">
            Supported: JPG, PNG, PDF (Max 5MB)
          </p>
        </div>
 
        {errorMessage && (
          <p className="mb-4 text-xs font-medium text-red-500">{errorMessage}</p>
        )}
 
        <button
          type="submit"
          className="w-full rounded-lg bg-[#173F4B] py-3 text-sm font-semibold text-white transition hover:bg-[#12323E]"
        >
          Continue
        </button>
      </form>
    </>
  );
}