import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowLeft, CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

interface ReportViewerProps {
  reportId: string;
  onBack: () => void;
}

const ReportViewer: React.FC<ReportViewerProps> = ({ reportId, onBack }) => {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const fetchReport = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/v1/report/${reportId}`);
        if (response.data.status) {
          // Still processing
          setLoading(true);
        } else {
          setReport(response.data);
          setLoading(false);
          clearInterval(interval);
        }
      } catch (err: any) {
        if (err.response && err.response.status === 404) {
           // Might not exist yet if just started, or invalid ID
        } else {
           setError('Failed to fetch report.');
           clearInterval(interval);
        }
      }
    };

    fetchReport();
    interval = setInterval(fetchReport, 2000); // poll every 2s

    return () => clearInterval(interval);
  }, [reportId]);

  if (error) return (
    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
      <XCircle size={48} color="var(--error)" style={{ margin: '0 auto 1rem' }} />
      <h2>Error</h2>
      <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
      <button className="btn" style={{ marginTop: '1rem' }} onClick={onBack}>Go Back</button>
    </div>
  );

  if (loading || !report) return (
    <div className="glass-panel" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
      <div className="loader" style={{ width: '48px', height: '48px', borderWidth: '4px', marginBottom: '1.5rem' }}></div>
      <h2>Analyzing Document...</h2>
      <p style={{ color: 'var(--text-secondary)' }}>Running NLP models for readability and structure. This may take a moment.</p>
    </div>
  );

  const readabilityScore = report.readability.flesch_reading_ease || 0;
  const isComplex = readabilityScore < 50;

  return (
    <div>
      <button 
        onClick={onBack} 
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', marginBottom: '2rem', fontSize: '1rem' }}
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Quality Report: {report.filename}</h2>
        <p style={{ color: 'var(--text-secondary)' }}>ID: {reportId}</p>
      </div>

      <div className="grid">
        <div className="glass-panel card">
          <div className="card-header">
            <h3>Readability Score</h3>
            {isComplex ? <AlertTriangle color="var(--warning)" /> : <CheckCircle color="var(--success)" />}
          </div>
          <div className={`score ${isComplex ? 'warning' : ''}`}>
            {readabilityScore.toFixed(1)}
          </div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
            <strong>Flesch-Kincaid Grade:</strong> {report.readability.flesch_kincaid_grade} <br/>
            <strong>Gunning Fog:</strong> {report.readability.gunning_fog}
          </p>
        </div>

        <div className="glass-panel card">
          <div className="card-header">
            <h3>Structural Health</h3>
            {report.structure.issues.length > 0 ? <AlertTriangle color="var(--warning)" /> : <CheckCircle color="var(--success)" />}
          </div>
          <div className={`score ${report.structure.score < 80 ? 'warning' : ''}`}>
            {report.structure.score}/100
          </div>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            <li>{report.structure.heading_count} Headings found</li>
            <li>{report.structure.paragraph_count} Paragraphs</li>
          </ul>
        </div>

        <div className="glass-panel card">
          <div className="card-header">
            <h3>Duplication Check</h3>
            {report.duplication.flagged_for_duplication ? <XCircle color="var(--error)" /> : <CheckCircle color="var(--success)" />}
          </div>
          <div className={`score ${report.duplication.flagged_for_duplication ? 'danger' : ''}`}>
            {(report.duplication.max_similarity_score * 100).toFixed(0)}%
          </div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
            Max similarity with known database documents.
          </p>
        </div>
      </div>

      {report.readability.complex_sentences_sample && report.readability.complex_sentences_sample.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Info size={20} color="var(--primary)" /> Complex Sentences Detected
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Consider simplifying these sentences to improve readability:</p>
          <ul className="metric-list">
            {report.readability.complex_sentences_sample.map((sentence: string, idx: number) => (
              <li key={idx} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', marginBottom: '0.5rem', display: 'block' }}>
                "{sentence.trim()}"
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ReportViewer;
