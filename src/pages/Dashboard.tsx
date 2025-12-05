import { Thermometer, Droplets, Sun, Activity } from 'lucide-react';
import SensorCard from '../components/Dashboard/SensorCard';
import ControlPanel from '../components/Dashboard/ControlPanel';
import AlertsPanel from '../components/Dashboard/AlertsPanel';
import ChartSection from '../components/Dashboard/ChartSection';
import RecommendationPanel from '../components/Dashboard/RecommendationPanel';

const Dashboard = () => {
    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Admin. Here's what's happening in your greenhouse.</p>
            </div>

            {/* Top Row: Sensors & Controls */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
                marginBottom: '1.5rem'
            }}>
                {/* Sensor Group */}
                <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <SensorCard
                        title="Temperature"
                        value="25.3°C"
                        unit=""
                        icon={Thermometer}
                        color="var(--accent-green)"
                        percentage={70}
                    />
                    <SensorCard
                        title="Humidity"
                        value="68%"
                        unit="RH"
                        icon={Droplets}
                        color="var(--accent-blue)"
                        percentage={68}
                    />
                    <SensorCard
                        title="pH Level"
                        value="6.8"
                        unit="pH"
                        icon={Activity}
                        color="var(--accent-orange)"
                        percentage={60}
                    />
                    <SensorCard
                        title="Light Intensity"
                        value="7500"
                        unit="Lux"
                        icon={Sun}
                        color="var(--accent-orange)"
                        percentage={85}
                    />
                </div>

                {/* Control Panel */}
                <div className="animate-fade-in delay-100">
                    <ControlPanel />
                </div>

                {/* Alerts & Recommendations */}
                <div className="animate-fade-in delay-200" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <AlertsPanel />
                    <RecommendationPanel />
                </div>
            </div>

            {/* Bottom Row: Charts */}
            <div className="animate-fade-in delay-300" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <ChartSection
                    title="Temperature (Last 24h)"
                    dataKey="temp"
                    color="var(--accent-green)"
                    unit="°C"
                />
                <ChartSection
                    title="Humidity (Last 24h)"
                    dataKey="humidity"
                    color="var(--accent-blue)"
                    unit="%"
                />
            </div>
        </div>
    );
};

export default Dashboard;
