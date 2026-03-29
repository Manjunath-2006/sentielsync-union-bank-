import { useState } from 'react';
import { MdOutlineUploadFile, MdOutlineCheckCircle, MdOutlineInsertDriveFile } from 'react-icons/md';
import { FiLoader } from 'react-icons/fi';

function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  return lines.slice(1).map(line => {
    const vals = line.split(',').map(v => v.trim());
    const obj = {};
    headers.forEach((h, i) => (obj[h] = vals[i]));
    const risk = parseFloat(obj.risk || obj.risk_score || 0);
    const level = obj.level || obj.risk_level || (risk >= 0.7 ? 'HIGH' : risk >= 0.4 ? 'MEDIUM' : 'LOW');
    return {
      id: obj.id || obj.customer_id || `C${Math.random().toString(36).slice(2,5).toUpperCase()}`,
      risk,
      level: level.toUpperCase(),
      reasons: obj.reasons ? obj.reasons.split(';') : ['Parsed from CSV'],
      action: obj.action || obj.recommended_action || 'Review',
    };
  }).filter(c => c.id && !isNaN(c.risk));
}

export default function FileUpload({ onDataLoaded }) {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | processing | done

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setStatus('processing');
    const reader = new FileReader();
    reader.onload = (ev) => {
      setTimeout(() => {
        try {
          const parsed = parseCSV(ev.target.result);
          if (parsed.length > 0) onDataLoaded(parsed);
        } catch (_) {}
        setStatus('done');
      }, 1200);
    };
    reader.readAsText(f);
    e.target.value = '';
  };

  return (
    <div className="file-upload-section">
      <label className="upload-label">
        <MdOutlineUploadFile size={18} />
        Upload CSV Dataset
        <input type="file" accept=".csv" onChange={handleFile} />
      </label>

      <div className="upload-info">
        {file ? (
          <>
            <div className="upload-filename">
              <MdOutlineInsertDriveFile color="#2563eb" />
              {file.name}
            </div>
            <div className="upload-meta">{(file.size / 1024).toFixed(1)} KB · CSV</div>
          </>
        ) : (
          <div className="upload-hint">Upload a CSV with columns: id, risk, level, reasons, action</div>
        )}
      </div>

      {status === 'processing' && (
        <div className="upload-status processing">
          <FiLoader style={{ animation: 'spin 0.8s linear infinite' }} />
          Processing…
        </div>
      )}
      {status === 'done' && (
        <div className="upload-status success">
          <MdOutlineCheckCircle />
          Loaded Successfully
        </div>
      )}
    </div>
  );
}
