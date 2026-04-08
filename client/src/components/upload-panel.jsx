export function UploadPanel({ onUpload, uploading, uploads }) {
  return (
    <div className="upload-panel">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Retratos e referencias</p>
          <h2>Uploads preparados</h2>
        </div>
      </div>
      <label className="upload-dropzone">
        <input
          type="file"
          accept="image/*"
          onChange={(event) => onUpload(event.target.files?.[0])}
          disabled={uploading}
        />
        <span>{uploading ? "Enviando..." : "Clique para anexar uma imagem"}</span>
        <small>Ja fica pronto para retratos, mapas de rosto e referencias futuras.</small>
      </label>

      <div className="upload-list">
        {uploads.map((upload) => (
          <div className="upload-item" key={upload.id}>
            <strong>{upload.originalName}</strong>
            <span>{Math.round(upload.size / 1024)} KB</span>
          </div>
        ))}
      </div>
    </div>
  );
}
