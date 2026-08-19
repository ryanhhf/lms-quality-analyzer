import React, { useCallback, useState } from 'react';
import { UploadCloud, File, AlertCircle } from 'lucide-react';
import axios from 'axios';

interface UploadProps {
  onUploadComplete: (taskId: string) => void;
}

const Upload: React.FC<UploadProps> = ({ onUploadComplete }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const processFile = async (file: File) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
    
    // Minimal check due to differing OS mime types, better to check extension
    if (!file.name.match(/\.(pdf|docx|pptx)$/i)) {
      setError('Please upload a PDF, DOCX, or PPTX file.');
      return;
    }

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/api/v1/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onUploadComplete(response.data.task_id);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error uploading file.');
      setIsUploading(false);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '3rem' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Upload Learning Material</h2>
      
      <div 
        className="upload-zone"
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        style={{ borderColor: isDragging ? '#A78BFA' : 'var(--primary)' }}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        {isUploading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="loader" style={{ marginBottom: '1rem' }}></div>
            <p>Uploading and analyzing document...</p>
          </div>
        ) : (
          <>
            <UploadCloud size={48} color={isDragging ? '#A78BFA' : 'var(--primary)'} style={{ marginBottom: '1rem' }} />
            <h3>Drag & Drop your file here</h3>
            <p>Supports .PDF, .DOCX, and .PPTX</p>
            <input 
              id="file-upload" 
              type="file" 
              accept=".pdf,.docx,.pptx" 
              onChange={handleChange} 
            />
          </>
        )}
      </div>

      {error && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={20} />
          {error}
        </div>
      )}
    </div>
  );
};

export default Upload;
