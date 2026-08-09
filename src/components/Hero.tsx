import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

export const Hero = () => {
    return (
        <section id="home" className="section-container" style={{ 
            display: 'flex', 
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '60px'
        }}>
            <motion.div 
                className="hero-text" 
                style={{ maxWidth: '55%', position: 'relative', zIndex: 10 }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.2 }
                    }
                }}
            >
                <motion.h1 
                    variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.5 } } }}
                    style={{ fontSize: '4.5rem', marginBottom: '1rem', lineHeight: 1.1 }}
                >
                    Hi, I'm <span className="animated-gradient-text" style={{ 
                        textShadow: '0 0 30px rgba(96,165,250,0.5)' 
                    }}>Soham Rothe</span>
                </motion.h1>
                <motion.h2 
                    variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { type: 'spring', bounce: 0.4 } } }}
                    style={{ fontSize: '1.8rem', color: 'var(--text-color)', marginBottom: '1.5rem', fontWeight: 400 }}
                >
                    Computer Engineering Student & Developer
                </motion.h2>
                <motion.p 
                    variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { type: 'spring', bounce: 0.4 } } }}
                    style={{ fontSize: '1.15rem', marginBottom: '2.5rem', opacity: 0.9 }}
                >
                    I am a highly skilled programmer, web developer, and problem-solver. As a strong communicator and team player, I am eager to contribute to innovative projects and grow professionally. I am currently open to relocation and full-time opportunities.
                </motion.p>
                <motion.a 
                    href="#contact"
                    variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { type: 'spring', bounce: 0.5 } } }}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(96,165,250,0.8)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '14px 32px',
                        background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '30px',
                        fontWeight: 600,
                        fontSize: '1.1rem',
                        display: 'inline-block',
                        boxShadow: '0 10px 20px rgba(59, 130, 246, 0.4)',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}
                >
                    Get In Touch
                </motion.a>
                
                <motion.div 
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.5, delay: 0.5 } } }}
                    style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}
                >
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-color)', fontSize: '1.8rem', transition: 'all 0.3s' }} onMouseOver={e => {e.currentTarget.style.color = '#0077b5'; e.currentTarget.style.transform = 'scale(1.2)'}} onMouseOut={e => {e.currentTarget.style.color = 'var(--text-color)'; e.currentTarget.style.transform = 'scale(1)'}}>
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-color)', fontSize: '1.8rem', transition: 'all 0.3s' }} onMouseOver={e => {e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'scale(1.2)'}} onMouseOut={e => {e.currentTarget.style.color = 'var(--text-color)'; e.currentTarget.style.transform = 'scale(1)'}}>
                        <FaGithub />
                    </a>
                    <a href="mailto:sohamrothe2004@gmail.com" style={{ color: 'var(--text-color)', fontSize: '1.8rem', transition: 'all 0.3s' }} onMouseOver={e => {e.currentTarget.style.color = '#ea4335'; e.currentTarget.style.transform = 'scale(1.2)'}} onMouseOut={e => {e.currentTarget.style.color = 'var(--text-color)'; e.currentTarget.style.transform = 'scale(1)'}}>
                        <FaEnvelope />
                    </a>
                </motion.div>
            </motion.div>

            <motion.div 
                className="hero-img"
                initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
                style={{ position: 'relative', zIndex: 10 }}
            >
                <motion.div
                    animate={{ y: [-15, 15, -15] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                    <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} glareEnable={true} glareMaxOpacity={0.5} glarePosition="all" scale={1.05} transitionSpeed={2000}>
                        <div style={{
                            position: 'absolute',
                            inset: '-15px',
                            background: 'linear-gradient(45deg, var(--secondary-color), #8b5cf6, #ec4899)',
                            borderRadius: '30px',
                            filter: 'blur(25px)',
                            opacity: 0.6,
                            zIndex: -1,
                            animation: 'pulse 3s infinite alternate'
                        }} />
                        <img 
                            src="./profile.png" 
                            alt="Soham Rothe" 
                            style={{
                                width: '380px',
                                borderRadius: '25px',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                objectFit: 'cover',
                                border: '2px solid rgba(255,255,255,0.1)'
                            }}
                        />
                    </Tilt>
                </motion.div>
            </motion.div>
            
            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    zIndex: 10
                }}
            >
                <span style={{ fontSize: '0.9rem', opacity: 0.6, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    style={{
                        width: '24px',
                        height: '40px',
                        border: '2px solid var(--text-color)',
                        borderRadius: '12px',
                        display: 'flex',
                        justifyContent: 'center',
                        paddingTop: '6px',
                        opacity: 0.6
                    }}
                >
                    <motion.div
                        animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        style={{
                            width: '4px',
                            height: '6px',
                            background: 'var(--text-color)',
                            borderRadius: '2px'
                        }}
                    />
                </motion.div>
            </motion.div>
            
            <style>{`
                @keyframes pulse {
                    0% { opacity: 0.4; transform: scale(0.95); }
                    100% { opacity: 0.7; transform: scale(1.05); }
                }
                @media (max-width: 768px) {
                    #home {
                        flex-direction: column-reverse !important;
                        text-align: center;
                        gap: 4rem;
                        padding-top: 8rem;
                    }
                    .hero-text {
                        max-width: 100% !important;
                    }
                    .hero-img img {
                        width: 320px !important;
                    }
                }
            `}</style>
        </section>
    );
};
