import { AlertTriangle, X } from 'lucide-react';

const AlertsPanel = () => {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3>System Alerts</h3>
                <span style={{
                    backgroundColor: 'var(--accent-red)',
                    color: 'white',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                }}>
                    1 New
                </span>
            </div>

            <div style={{
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderLeft: '4px solid var(--accent-red)',
                padding: '1rem',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'start',
                gap: '1rem'
            }}>
                <AlertTriangle color="var(--accent-red)" size={24} />
                <div style={{ flex: 1 }}>
                    <h4 style={{ color: 'var(--accent-red)', fontSize: '0.95rem', marginBottom: '0.25rem' }}>pH Level Critical</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        pH level is 8.2, which is above the optimal range (5.5 - 6.5). Check nutrient solution.
                    </p>
                </div>
                <button style={{ padding: '0.25rem', backgroundColor: 'transparent', color: 'var(--text-secondary)' }}>
                    <X size={16} />
                </button>
            </div>
        </div>
    );
};

export default AlertsPanel;
