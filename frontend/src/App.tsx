import React, { useState } from 'react';
import { BookOpen, BarChart3, Upload as UploadIcon, CheckCircle2 } from 'lucide-react';
import Upload from './components/Upload';
import Dashboard from './components/Dashboard';
import ReportViewer from './components/ReportViewer';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'upload' | 'report'>('dashboard');
  const [activeReportId, setActiveReportId] = useState<string | null>(null);

  const handleUploadComplete = (taskId: string) => {
    setActiveReportId(taskId);
    setCurrentView('report');
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <div className="brand flex items-center" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={28} color="#A78BFA" />
            LMS Quality Analyzer
          </div>
          <nav style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className={`btn ${currentView === 'dashboard' ? 'active' : ''}`}
              style={{ background: currentView === 'dashboard' ? 'var(--primary)' : 'transparent', border: '1px solid var(--border)' }}
              onClick={() => setCurrentView('dashboard')}
            >
              <BarChart3 size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} /> Dashboard
            </button>
            <button 
              className={`btn ${currentView === 'upload' ? 'active' : ''}`}
              style={{ background: currentView === 'upload' ? 'var(--primary)' : 'transparent', border: '1px solid var(--border)' }}
              onClick={() => setCurrentView('upload')}
            >
              <UploadIcon size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} /> Analyze New
            </button>
          </nav>
        </header>

        <main>
          {currentView === 'dashboard' && <Dashboard onViewReport={(id) => { setActiveReportId(id); setCurrentView('report'); }} />}
          {currentView === 'upload' && <Upload onUploadComplete={handleUploadComplete} />}
          {currentView === 'report' && activeReportId && <ReportViewer reportId={activeReportId} onBack={() => setCurrentView('dashboard')} />}
        </main>
      </div>
    </div>
  );
}

export default App;
