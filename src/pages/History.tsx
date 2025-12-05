import { useState } from 'react';
import { Calendar, Filter, Download, ChevronLeft, ChevronRight } from 'lucide-react';

const mockHistoryData = [
    { id: 1, timestamp: '2023-10-27 08:00', temp: 24.5, humidity: 60, ph: 6.5, light: 7200, status: 'Normal' },
    { id: 2, timestamp: '2023-10-27 09:00', temp: 25.1, humidity: 58, ph: 6.4, light: 7500, status: 'Normal' },
    { id: 3, timestamp: '2023-10-27 10:00', temp: 26.2, humidity: 55, ph: 6.2, light: 8000, status: 'Normal' },
    { id: 4, timestamp: '2023-10-27 11:00', temp: 27.5, humidity: 53, ph: 6.0, light: 8500, status: 'Warning' },
    { id: 5, timestamp: '2023-10-27 12:00', temp: 28.1, humidity: 50, ph: 5.9, light: 9000, status: 'Warning' },
    { id: 6, timestamp: '2023-10-27 13:00', temp: 28.5, humidity: 48, ph: 5.8, light: 9200, status: 'Critical' },
    { id: 7, timestamp: '2023-10-27 14:00', temp: 28.0, humidity: 50, ph: 6.0, light: 8800, status: 'Warning' },
    { id: 8, timestamp: '2023-10-27 15:00', temp: 27.2, humidity: 52, ph: 6.2, light: 8200, status: 'Normal' },
    { id: 9, timestamp: '2023-10-27 16:00', temp: 26.5, humidity: 55, ph: 6.4, light: 7600, status: 'Normal' },
    { id: 10, timestamp: '2023-10-27 17:00', temp: 25.8, humidity: 58, ph: 6.5, light: 6000, status: 'Normal' },
];

const History = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Normal': return 'var(--accent-green)';
            case 'Warning': return 'var(--accent-orange)';
            case 'Critical': return 'var(--accent-red)';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Data History</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>View and analyze historical sensor data logs.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="flex-center" style={{ gap: '0.5rem' }}>
                        <Calendar size={18} /> Date Range
                    </button>
                    <button className="flex-center" style={{ gap: '0.5rem' }}>
                        <Download size={18} /> Export CSV
                    </button>
                </div>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>Sensor Logs</h3>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div className="flex-center" style={{
                            backgroundColor: 'var(--bg-dark)',
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            border: '1px solid var(--border-color)',
                            gap: '0.5rem'
                        }}>
                            <Filter size={16} color="var(--text-secondary)" />
                            <input
                                type="text"
                                placeholder="Filter data..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontSize: '0.9rem'
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: 'var(--bg-card-hover)', borderBottom: '1px solid var(--border-color)' }}>
                                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Timestamp</th>
                                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Temperature</th>
                                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Humidity</th>
                                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>pH Level</th>
                                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Light (Lux)</th>
                                <th style={{ padding: '1rem 1.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockHistoryData.map((row) => (
                                <tr key={row.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }}>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{row.timestamp}</td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{row.temp}°C</td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{row.humidity}%</td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{row.ph}</td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{row.light}</td>
                                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>
                                        <span style={{
                                            color: getStatusColor(row.status),
                                            backgroundColor: `${getStatusColor(row.status)}20`,
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '12px',
                                            fontSize: '0.8rem',
                                            fontWeight: '600'
                                        }}>
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Showing 1-10 of 128 entries</span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button style={{ padding: '0.4rem', borderRadius: '6px' }} disabled><ChevronLeft size={18} /></button>
                        <button style={{ padding: '0.4rem', borderRadius: '6px', backgroundColor: 'var(--accent-blue)', color: 'white' }}>1</button>
                        <button style={{ padding: '0.4rem', borderRadius: '6px' }}>2</button>
                        <button style={{ padding: '0.4rem', borderRadius: '6px' }}>3</button>
                        <button style={{ padding: '0.4rem', borderRadius: '6px' }}>...</button>
                        <button style={{ padding: '0.4rem', borderRadius: '6px' }}><ChevronRight size={18} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default History;
