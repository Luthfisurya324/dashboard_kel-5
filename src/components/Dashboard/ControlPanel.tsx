import { useState } from 'react';
import { Sun, Droplets, type LucideIcon } from 'lucide-react';

interface ToggleSwitchProps {
    label: string;
    isOn: boolean;
    onToggle: () => void;
    icon: LucideIcon;
    color: string;
}

const ToggleSwitch = ({ label, isOn, onToggle, icon: Icon, color }: ToggleSwitchProps) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem',
        backgroundColor: 'var(--bg-dark)',
        borderRadius: '12px',
        marginBottom: '1rem'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
                padding: '0.5rem',
                borderRadius: '8px',
                backgroundColor: isOn ? `${color}20` : 'var(--bg-card-hover)',
                color: isOn ? color : 'var(--text-secondary)'
            }}>
                <Icon size={24} />
            </div>
            <div>
                <p style={{ fontWeight: '600' }}>{label}</p>
                <p style={{ fontSize: '0.8rem', color: isOn ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
                    {isOn ? 'Active' : 'Inactive'}
                </p>
            </div>
        </div>

        <button
            onClick={onToggle}
            style={{
                width: '50px',
                height: '28px',
                borderRadius: '14px',
                backgroundColor: isOn ? color : 'var(--bg-card-hover)',
                position: 'relative',
                padding: '2px',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease'
            }}
        >
            <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: 'white',
                transform: isOn ? 'translateX(22px)' : 'translateX(0)',
                transition: 'transform 0.3s ease',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }} />
        </button>
    </div>
);

const ControlPanel = () => {
    const [pumpOn, setPumpOn] = useState(true);
    const [lightsOn, setLightsOn] = useState(false);

    return (
        <div className="card" style={{ height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Remote Control</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Manual Override</span>
            </div>

            <ToggleSwitch
                label="Water Pump"
                isOn={pumpOn}
                onToggle={() => setPumpOn(!pumpOn)}
                icon={Droplets}
                color="var(--accent-blue)"
            />

            <ToggleSwitch
                label="Grow Lights"
                isOn={lightsOn}
                onToggle={() => setLightsOn(!lightsOn)}
                icon={Sun}
                color="var(--accent-orange)"
            />

            <div style={{ marginTop: '1rem', padding: '1rem', borderRadius: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px dashed var(--accent-green)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent-green)', textAlign: 'center' }}>
                    System is running in <strong>Auto Mode</strong>
                </p>
            </div>
        </div>
    );
};

export default ControlPanel;
