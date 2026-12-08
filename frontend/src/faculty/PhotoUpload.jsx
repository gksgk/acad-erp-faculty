import { useEffect, useState } from "react";

export default function PhotoUpload({
  firstName,
  lastName,
  photographPath,
  initialFile = null,
  onPhotoChange,
}) {
  const [file, setFile] = useState(initialFile);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [failedSource, setFailedSource] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handlePhotoChange(event) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setError("Please select a JPG or PNG photograph.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size === 0) {
      setError("The selected file is empty.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      setError("The photograph must be 2 MB or smaller.");
      event.target.value = "";
      return;
    }

    setError("");
    setFailedSource(null);
    setFile(selectedFile);
    onPhotoChange(selectedFile);
  }

  const photoSource = previewUrl || photographPath;
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`;

  return (
    <div className="photo-section">
      {photoSource && failedSource !== photoSource ? (
        <img
          className="photo-preview"
          src={photoSource}
          alt={`${firstName} ${lastName}`}
          onError={() => setFailedSource(photoSource)}
        />
      ) : (
        <span className="photo-placeholder" aria-hidden="true">
          {initials}
        </span>
      )}

      <div className="photo-controls">
        <label htmlFor="faculty-photo">Change photograph</label>

        <input
          id="faculty-photo"
          type="file"
          accept="image/jpeg,image/png"
          onChange={handlePhotoChange}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={
            error ? "photo-help photo-error" : "photo-help"
          }
        />

        <p id="photo-help">JPG or PNG · Up to 2 MB</p>

        {error && (
          <p id="photo-error" className="photo-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}