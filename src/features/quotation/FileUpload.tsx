"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Camera } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { MAX_FILE_COUNT, validateImageFile } from "@/lib/validation/inquiry";

type FileUploadProps = {
  files: File[];
  onChange: (files: File[]) => void;
  error?: string;
};

export function FileUpload({ files, onChange, error }: FileUploadProps) {
  const [localError, setLocalError] = useState<string | null>(null);
  const previews = useMemo(
    () =>
      files.map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}`,
        file,
        url: URL.createObjectURL(file),
      })),
    [files],
  );

  useEffect(() => {
    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [previews]);

  const onDrop = useCallback(
    (accepted: File[]) => {
      const next = [...files];
      for (const file of accepted) {
        const message = validateImageFile(file);
        if (message) {
          setLocalError(message);
          return;
        }
        if (next.length >= MAX_FILE_COUNT) {
          setLocalError(`Możesz dodać maksymalnie ${MAX_FILE_COUNT} zdjęć.`);
          return;
        }
        next.push(file);
      }
      setLocalError(null);
      onChange(next);
    },
    [files, onChange],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
      "image/heic": [".heic"],
    },
    multiple: true,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`border border-dashed px-4 py-8 text-center ${
          isDragActive ? "border-copper bg-copper/5" : "border-line"
        }`}
      >
        <input {...getInputProps()} capture="environment" />
        <Camera className="mx-auto h-7 w-7" aria-hidden="true" />
        <p className="mt-2 font-semibold">
          {isDragActive ? "Upuść zdjęcia tutaj" : "Dodaj zdjęcia uszkodzenia"}
        </p>
        <p className="mt-1 text-sm text-muted">
          Przeciągnij zdjęcia tutaj lub wybierz pliki z urządzenia.
        </p>
      </div>

      {previews.length > 0 ? (
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {previews.map((preview) => (
            <li key={preview.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview.url} alt="" className="h-24 w-full object-cover" />
              <button
                type="button"
                className="absolute top-1 right-1 bg-ink px-2 text-white"
                onClick={() => onChange(files.filter((file) => file !== preview.file))}
              >
                <span className="sr-only">Usuń zdjęcie</span>×
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {localError || error ? (
        <p className="mt-2 text-sm text-danger" role="alert">
          {localError || error}
        </p>
      ) : null}
    </div>
  );
}
