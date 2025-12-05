import { Sparkles, ArrowRight } from 'lucide-react';

const RecommendationPanel = () => {
    return (
        <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Sparkles color="var(--accent-blue)" size={20} />
                <h3>Smart Recommendations (AI)</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Nutrient Prediction</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Optimal refill in <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>~3 days (72h)</span> based on current consumption rate.
                    </p>
                </div>

                <div>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>System Health</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Machine Learning analysis indicates <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>98% efficiency</span>. No anomalies detected in pump vibration patterns.
                    </p>
                </div>
            </div>

            <button style={{
                marginTop: '1rem',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--accent-blue)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)'
            }}>
                View Full Analysis <ArrowRight size={16} />
            </button>
        </div>
    );
};

export default RecommendationPanel;
