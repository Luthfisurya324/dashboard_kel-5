import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';

const MainLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <main className="main-content" style={{
                flex: 1,
                padding: '2rem',
                backgroundColor: 'var(--bg-dark)',
                minHeight: '100vh',
                width: '100%'
            }}>
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsSidebarOpen(true)}
                    style={{
                        marginBottom: '1rem',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-primary)',
                        cursor: 'pointer',
                        display: 'none' // Hidden by default, shown in mobile via CSS
                    }}
                >
                    <Menu size={24} />
                </button>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
