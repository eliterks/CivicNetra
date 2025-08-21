
import { useState, useRef, useEffect } from "react";

export default function PotholeDetection() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setResult(null);
    setError(null);
    if (selectedFile) {
      setImageUrl(URL.createObjectURL(selectedFile));
    } else {
      setImageUrl(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/predict/`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Prediction failed");
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  // Draw bounding boxes on canvas when result or imageUrl changes
  useEffect(() => {
    if (!result || !imageUrl || !canvasRef.current) return;
    const img = new window.Image();
    img.src = imageUrl;
    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;
      // Set canvas size to match image
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      // Draw bounding boxes
      if (result.predictions && Array.isArray(result.predictions)) {
        result.predictions.forEach((pred: any) => {
          ctx.strokeStyle = "#FF0000";
          ctx.lineWidth = 3;
          ctx.strokeRect(pred.x, pred.y, pred.width, pred.height);
          ctx.font = "16px Arial";
          ctx.fillStyle = "#FF0000";
          ctx.fillText(
            `${pred.class} (${(pred.confidence * 100).toFixed(1)}%)`,
            pred.x,
            pred.y > 20 ? pred.y - 5 : pred.y + 20
          );
        });
      }
    };
  }, [result, imageUrl]);

  return (
    <div className="max-w-xl mx-auto py-12">
      <h1 className="text-2xl font-bold mb-4">Pothole Detection</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded" disabled={!file || loading}>
          {loading ? "Detecting..." : "Detect Potholes"}
        </button>
      </form>
      {error && <div className="text-red-600 mt-4">{error}</div>}
      {imageUrl && (
        <div className="mt-6 flex flex-col items-center">
          <h2 className="font-semibold mb-2">Uploaded Image:</h2>
          <canvas ref={canvasRef} style={{ maxWidth: "100%", borderRadius: 8, boxShadow: "0 2px 8px #0001" }} />
        </div>
      )}
      {result && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Detection Summary:</h2>
          <div className="mb-2 text-gray-700">
            {result.predictions && result.predictions.length > 0 ? (
              <>
                <span className="font-bold">{result.predictions.length}</span> pothole(s) detected.
              </>
            ) : (
              <span>No potholes detected.</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
