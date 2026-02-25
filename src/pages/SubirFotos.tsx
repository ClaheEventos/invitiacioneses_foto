import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const WEBAPP_URL = "https://script.google.com/a/macros/claheeventos.com/s/AKfycbwtMwDHjhBbomOrbNhM5Bv9FcbHLI0ElcLUbvLw4T6467EzrLa3c5T9Hjt9hYgiPoo_/exec";

export default function SubirFotos() {
  const { eventoId } = useParams<{ eventoId: string }>();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Manejar selección y vista previa
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    if (selectedFile) {
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
      setMsg(""); // Limpiar mensajes previos
    } else {
      setPreview(null);
    }
  };

  const subir = async () => {
    if (!file || !eventoId) return;
    setLoading(true);
    setMsg("PREPARANDO IMAGEN...");

    try {
      const base64 = await toBase64(file);
      setMsg("SUBIENDO ...");

      // Simulamos un pequeño delay para que la animación se aprecie
      await fetch(WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          action: "subirFoto",
          eventoId,
          filename: file.name,
          base64,
        }),
      });

      setMsg("✨ ¡SUBIDA COMPLETADA!");
      setFile(null);
      setPreview(null);
      
      // Limpiar mensaje de éxito tras 3 segundos
      setTimeout(() => setMsg(""), 3000);

    } catch (e) {
      setMsg("❌ ERROR DE CONEXIÓN");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-wrapper">
      <div className="glass-card">
        <header className="card-header">
          <div className="brand-icon">📸</div>
          <h1>Captura el Momento</h1>
          <p>Sube tus fotos favoritas del evento</p>
        </header>

        {/* Zona de Carga / Vista Previa */}
        <div 
          className={`upload-zone ${preview ? 'has-preview' : ''}`} 
          onClick={() => !loading && fileInputRef.current?.click()}
        >
          {preview ? (
            <img src={preview} alt="Preview" className="img-fluid" />
          ) : (
            <div className="placeholder-content">
              <div className="plus-icon">+</div>
              <span>Tomar foto o elegir archivo</span>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            ref={fileInputRef}
            onChange={handleFileChange}
            hidden
          />
        </div>

        {/* Botón de Acción */}
        {file && !loading && (
          <button className="btn-upload" onClick={subir}>
            ENVIAR FOTOGRAFÍA
          </button>
        )}

        {/* Pantalla de Carga Premium */}
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <div className="loading-info">
              <span className="shimmer-text">{msg}</span>
              <div className="progress-track">
                <div className="progress-bar"></div>
              </div>
            </div>
          </div>
        )}

        {/* Mensaje de Estado (Éxito/Error) */}
        {!loading && msg && <p className="status-feedback">{msg}</p>}
      </div>

      <style>{`
        :root {
          --accent: #ffffff;
          --bg: #050505;
          --card-bg: #111111;
          --text-muted: #888888;
        }

        .main-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: radial-gradient(circle at center, #151515 0%, #050505 100%);
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          padding: 20px;
          color: white;
        }

        .glass-card {
          width: 100%;
          max-width: 400px;
          background: var(--card-bg);
          border: 1px solid #222;
          border-radius: 32px;
          padding: 40px 30px;
          text-align: center;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .brand-icon { font-size: 3rem; margin-bottom: 10px; }
        
        h1 { font-size: 1.6rem; font-weight: 700; margin: 0; letter-spacing: -0.5px; }
        
        .card-header p { 
          color: var(--text-muted); 
          font-size: 0.9rem; 
          margin-top: 8px; 
          margin-bottom: 30px; 
        }

        /* Zona de interacción */
        .upload-zone {
          width: 100%;
          aspect-ratio: 1;
          background: #181818;
          border: 2px dashed #333;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .upload-zone:hover { border-color: #555; background: #1d1d1d; }
        .upload-zone.has-preview { border-style: solid; border-color: #222; }

        .img-fluid { width: 100%; height: 100%; object-fit: cover; animation: fadeIn 0.4s ease; }

        .placeholder-content { color: #555; display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .plus-icon { font-size: 2.5rem; font-weight: 200; }

        /* Botón */
        .btn-upload {
          width: 100%;
          margin-top: 25px;
          padding: 18px;
          background: var(--accent);
          color: black;
          border: none;
          border-radius: 16px;
          font-weight: 800;
          font-size: 0.9rem;
          letter-spacing: 1px;
          cursor: pointer;
          transition: transform 0.2s, opacity 0.2s;
        }

        .btn-upload:active { transform: scale(0.97); }

        /* Pantalla de Carga */
        .loading-container {
          margin-top: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          animation: fadeIn 0.3s ease;
        }

        .spinner {
          width: 30px;
          height: 30px;
          border: 2px solid rgba(255,255,255,0.1);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .shimmer-text {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #fff;
          opacity: 0.8;
        }

        .progress-track {
          width: 140px;
          height: 3px;
          background: #222;
          border-radius: 10px;
          margin-top: 8px;
          overflow: hidden;
          position: relative;
        }

        .progress-bar {
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, #222, #fff, #222);
          background-size: 200% 100%;
          animation: shimmer 1.2s infinite linear;
        }

        .status-feedback {
          margin-top: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}