import { useEffect, useState } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
    const [isDark, setIsDark] = useState(true); // Default to dark mode based on previous preference

    useEffect(() => {
        const currentTheme = localStorage.getItem('theme');
        // By default, if no theme is set, let's use dark mode for the high-end look
        if (currentTheme === 'light-mode') {
            document.body.classList.remove('dark-mode');
            setIsDark(false);
        } else {
            document.body.classList.add('dark-mode');
            setIsDark(true);
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode');
            setIsDark(false);
        } else {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            setIsDark(true);
        }
    };

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
            style={{
                position: 'fixed',
                top: 0,
                width: '100%',
                zIndex: 1000,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 5%',
            }}
            className="glass-panel"
        >
            <motion.h1 
                whileHover={{ scale: 1.05 }}
                style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)', cursor: 'pointer' }}
            >
                Soham Rothe
            </motion.h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }} className="nav-links">
                    {['Home', 'Experience', 'Projects', 'Skills', 'Certifications', 'Education', 'Contact'].map((item, idx) => (
                        <motion.li 
                            key={item}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * idx }}
                        >
                            <motion.a 
                                href={`#${item.toLowerCase()}`} 
                                whileHover={{ color: 'var(--secondary-color)', y: -2 }}
                                style={{
                                    textDecoration: 'none',
                                    color: 'var(--primary-color)',
                                    fontWeight: 600,
                                    display: 'block'
                                }}
                            >
                                {item}
                            </motion.a>
                        </motion.li>
                    ))}
                </ul>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: isDark ? '#cbd5e1' : '#64748b' }} className="theme-label">Theme</span>
                    <motion.div 
                        onClick={toggleTheme}
                        style={{
                            width: '60px',
                            height: '32px',
                            background: isDark ? 'rgba(59, 130, 246, 0.4)' : 'rgba(203, 213, 225, 0.5)',
                            borderRadius: '50px',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '4px',
                            cursor: 'pointer',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                            justifyContent: isDark ? 'flex-end' : 'flex-start'
                        }}
                    >
                        <motion.div
                            layout
                            transition={{ type: "spring", stiffness: 700, damping: 30 }}
                            style={{
                                width: '24px',
                                height: '24px',
                                background: 'white',
                                borderRadius: '50%',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isDark ? "dark" : "light"}
                                    initial={{ opacity: 0, rotate: -180 }}
                                    animate={{ opacity: 1, rotate: 0 }}
                                    exit={{ opacity: 0, rotate: 180 }}
                                    transition={{ duration: 0.2 }}
                                    style={{ fontSize: '14px', color: isDark ? '#1e293b' : '#f59e0b' }}
                                >
                                    {isDark ? <FiMoon /> : <FiSun />}
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
            
            <style>{`
                @media (max-width: 900px) {
                    .nav-links {
                        display: none !important;
                    }
                }
            `}</style>
        </motion.nav>
    );
};
