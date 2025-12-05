import { NavLink } from 'react-router-dom';
import { LayoutDashboard, History, Settings, Sprout, X } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    const navItems = [
        { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/history', icon: <History size={20} />, label: 'History' },
        { path: '/settings', icon: <Settings size={20} />, label: 'Settings' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`mobile-overlay ${isOpen ? 'open' : ''}`}
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    zIndex: 20,
                    display: isOpen ? 'block' : 'none',
                    backdropFilter: 'blur(4px)'
                }}
            />

            <aside
                className={`sidebar ${isOpen ? 'open' : ''}`}
                style={{
                    width: '260px',
                    height: '100vh',
                    backgroundColor: 'var(--bg-card)',
                    borderRight: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    zIndex: 30,
                    transition: 'transform 0.3s ease-in-out',
                    // Transform is handled by CSS class in index.css for mobile
                }}
            >
                <div style={{ padding: '2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Sprout color="var(--accent-green)" size={28} />
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-green)' }}>GreenHouse</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="mobile-only"
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            padding: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav style={{ flex: 1, padding: '1rem' }}>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    onClick={() => window.innerWidth < 768 && onClose()}
                                    style={({ isActive }) => ({
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '12px',
                                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                        backgroundColor: isActive ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                                        borderLeft: isActive ? '4px solid var(--accent-green)' : '4px solid transparent',
                                        transition: 'all 0.2s ease',
                                        textDecoration: 'none'
                                    })}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--bg-card-hover)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <span style={{ fontWeight: 'bold' }}>K5</span>
                        </div>
                        <div>
                            <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Kelompok 5</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Admin</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
