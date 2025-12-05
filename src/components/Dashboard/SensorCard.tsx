import type { LucideIcon } from 'lucide-react';

interface SensorCardProps {
    title: string;
    value: string;
    unit: string;
    icon: LucideIcon;
    color: string;
    percentage: number;
}

const SensorCard = ({ title, value, unit, color, percentage }: SensorCardProps) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 1rem' }}>
            <div style={{ position: 'relative', width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Background Circle */}
                <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        stroke="var(--bg-card-hover)"
                        strokeWidth="8"
                        fill="transparent"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                    />
                </svg>

                {/* Center Value */}
                <div style={{ position: 'absolute', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{value}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{unit}</div>
                </div>
            </div>

            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{title}</p>
            </div>
        </div>
    );
};

export default SensorCard;
