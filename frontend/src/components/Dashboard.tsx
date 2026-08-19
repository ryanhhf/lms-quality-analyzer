import React, { useEffect, useState } from 'react';
import { FileText, ArrowRight, Activity, Zap } from 'lucide-react';

interface DashboardProps {
  onViewReport: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewReport }) => {
  // In a real app, fetch historical data from backend. Using mock for UI demonstration.
  const mockHistory = [
    { id: '1', name: 'Machine_Learning_Intro.pdf', score: 85, date: '2026-08-19' },
    { id: '2', name: 'Week3_Assignment.docx', score: 62, date: '2026-08-18' },
    { id: '3', name: 'Lecture_Notes_V2.pptx', score: 92, date: '2026-08-15' },
  ];

  return (
    <div>
      <div className="grid" style={{ marginBottom: '3rem' }}>
        <div className="glass-panel card">
          <div className="card-header">
            <h3 style={{ color: 'var(--text-secondary)' }}>Average Score</h3>
            <Activity size={24} color="var(--primary)" />
          </div>
          <div className="score">79.6</div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.875rem' }}>Across all uploaded materials</p>
        </div>
        
        <div className="glass-panel card">
          <div className="card-header">
            <h3 style={{ color: 'var(--text-secondary)' }}>Materials Analyzed</h3>
            <FileText size={24} color="var(--secondary)" />
          </div>
          <div className="score" style={{ color: 'var(--text-primary)' }}>124</div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.875rem' }}>+12 this week</p>
        </div>

        <div className="glass-panel card">
          <div className="card-header">
            <h3 style={{ color: 'var(--text-secondary)' }}>Critical Issues</h3>
            <Zap size={24} color="var(--warning)" />
          </div>
          <div className="score warning">7</div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.875rem' }}>Require immediate revision</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Analyses</h2>
        <ul className="metric-list">
          {mockHistory.map(item => (
            <li key={item.id} style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                  <FileText size={20} color="var(--primary)" />
                </div>
                <div>
                  <h4 style={{ fontWeight: 500 }}>{item.name}</h4>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Analyzed on {item.date}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ fontWeight: 600, color: item.score > 80 ? 'var(--success)' : item.score > 60 ? 'var(--warning)' : 'var(--error)' }}>
                  Score: {item.score}
                </div>
                <button 
                  className="btn" 
                  style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  onClick={() => onViewReport(item.id)}
                >
                  View <ArrowRight size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
