import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaLinkedin } from 'react-icons/fa';

const fadeInUp: any = {
    hidden: { opacity: 0, y: 50, scale: 0.9, rotateX: -15 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: { type: 'spring', damping: 15, stiffness: 100, mass: 1 }
    }
};

export const Experience = () => {
    const experiences = [
        {
            title: "Full Stack Developer Intern",
            company: "Gentech Engineering Services",
            duration: "Jan - Jun",
            desc: "Built responsive websites and applications utilizing HTML, CSS, and JavaScript."
        },
        {
            title: "Web Development Intern",
            company: "CODSOFT",
            duration: "2025",
            desc: "Designed and built responsive websites with HTML, CSS, and JavaScript, heavily applying front-end design principles."
        },
        {
            title: "Java Intern",
            company: "CODSOFT",
            duration: "2025",
            desc: "Developed fundamental Java applications and put Object-Oriented Programming (OOP) concepts into practice."
        }
    ];

    return (
        <section id="experience" className="section-container">
            <h2 className="section-title animated-gradient-text">Experience</h2>
            <div className="grid-container">
                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: idx * 0.2 }}
                    >
                        <Tilt glareEnable={true} glareMaxOpacity={0.4} glareColor="lightblue" glarePosition="all" scale={1.05} transitionSpeed={2500} className="card glass-panel">
                            <h3>{exp.title}</h3>
                            <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem', fontWeight: 600 }}>
                                {exp.company} | {exp.duration}
                            </p>
                            <p>{exp.desc}</p>
                        </Tilt>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export const Projects = () => {
    const projects = [
        {
            title: "FitPlus-AI Gym Instructing Application",
            desc: "An advanced application leveraging Artificial Intelligence and Machine Learning models to provide intelligent gym instruction and posture tracking."
        },
        {
            title: "Online Student Management System",
            desc: "A comprehensive system designed for task assignment, automated performance feedback, and score analysis."
        },
        {
            title: "Hospital Management System",
            desc: "A full platform handling appointment bookings, patient record management, and health data reporting."
        }
    ];

    return (
        <section id="projects" className="section-container" style={{ background: 'rgba(0,0,0,0.02)' }}>
            <h2 className="section-title animated-gradient-text">Projects</h2>
            <div className="grid-container">
                {projects.map((proj, idx) => (
                    <motion.div
                        key={idx}
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: idx * 0.2 }}
                    >
                        <Tilt glareEnable={true} glareMaxOpacity={0.4} glareColor="lightblue" glarePosition="all" scale={1.05} transitionSpeed={2500} className="card glass-panel">
                            <h3>{proj.title}</h3>
                            <p>{proj.desc}</p>
                        </Tilt>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export const Skills = () => {
    const skills = [
        "C / C++", "Java", "Python", "HTML5", "CSS3", "JavaScript",
        "Machine Learning (ML)", "Artificial Intelligence (AI)",
        "TensorFlow", "CNN", "Power BI", "Tableau", "SQL / Databases"
    ];

    return (
        <section id="skills" className="section-container">
            <h2 className="section-title animated-gradient-text">Technical Skills</h2>
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}
            >
                <Tilt glareEnable={true} glareMaxOpacity={0.2} glarePosition="all" transitionSpeed={2500} className="card glass-panel" style={{ height: 'auto' }}>
                    <div className="skill-tags">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                    <div style={{ marginTop: '2rem' }}>
                        <p style={{ marginBottom: '1rem' }}>
                            <strong style={{ color: 'var(--secondary-color)' }}>Soft Skills:</strong> Teamwork, Problem-solving, Communication, Time Management
                        </p>
                        <p>
                            <strong style={{ color: 'var(--secondary-color)' }}>Other Skills:</strong> Graphic Designing, Logo Designing, MS Office
                        </p>
                    </div>
                </Tilt>
            </motion.div>
        </section>
    );
};

export const Education = () => {
    const edu = [
        {
            degree: "B.Tech (Computer Engineering)",
            school: "St. Vincent Pallotti College of Engineering and Technology, Nagpur",
            details: "Graduation: 2026 | CGPA: 6.46"
        },
        {
            degree: "HSC (12th Grade)",
            school: "MKH Sancheti Junior College, Nagpur",
            details: "Completed: 2022 | Percentage: 63.03%"
        },
        {
            degree: "SSC (10th Grade)",
            school: "R.S. Mundle English School, Nagpur",
            details: "Completed: 2020 | Percentage: 74.05%"
        }
    ];

    return (
        <section id="education" className="section-container" style={{ background: 'rgba(0,0,0,0.02)' }}>
            <h2 className="section-title animated-gradient-text">Education</h2>
            <div className="grid-container">
                {edu.map((item, idx) => (
                    <motion.div
                        key={idx}
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: idx * 0.2 }}
                    >
                        <Tilt glareEnable={true} glareMaxOpacity={0.4} glareColor="lightblue" glarePosition="all" scale={1.05} transitionSpeed={2500} className="card glass-panel">
                            <h3>{item.degree}</h3>
                            <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem', fontWeight: 600 }}>
                                {item.school}
                            </p>
                            <p>{item.details}</p>
                        </Tilt>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export const Certifications = () => {
    const certs = [
        "FullStack Development Internship – GenTech Engineering Services",
        "Web Development Internship – CODSOFT",
        "Java Internship – CODSOFT",
        "Web Scraping with Python",
        "Gmail (Google Cloud)",
        "Adobe Photoshop"
    ];

    return (
        <section id="certifications" className="section-container">
            <h2 className="section-title animated-gradient-text">Certifications</h2>
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}
            >
                <Tilt glareEnable={true} glareMaxOpacity={0.2} glarePosition="all" transitionSpeed={2500} className="card glass-panel" style={{ height: 'auto' }}>
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
                        {certs.map((cert, idx) => (
                            <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                style={{
                                    padding: '1rem',
                                    marginBottom: '0.5rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    borderRadius: '10px',
                                    borderLeft: '4px solid var(--secondary-color)',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}
                            >
                                <span style={{ fontWeight: 500 }}>{cert}</span>
                            </motion.li>
                        ))}
                    </ul>
                </Tilt>
            </motion.div>
        </section>
    );
};

export const Contact = () => {
    return (
        <section id="contact" className="section-container">
            <h2 className="section-title animated-gradient-text">Get In Touch</h2>
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ maxWidth: '600px', margin: '0 auto', width: '100%', textAlign: 'center' }}
            >
                <Tilt glareEnable={true} glareMaxOpacity={0.2} transitionSpeed={2500} className="card glass-panel" style={{ height: 'auto' }}>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                        I am actively looking for full-time opportunities and am open to relocation.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                        <p>
                            <strong>Email:</strong> <a href="mailto:sohamrothe2004@gmail.com" style={{ color: 'var(--secondary-color)', textDecoration: 'none', fontWeight: 600 }}>sohamrothe2004@gmail.com</a>
                        </p>
                        <p>
                            <strong>Phone:</strong> <a href="tel:+917057920704" style={{ color: 'var(--secondary-color)', textDecoration: 'none', fontWeight: 600 }}>+91 70579 20704</a>
                        </p>
                        <p>
                            <strong>Location:</strong> Nagpur, Maharashtra
                        </p>
                        <p style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            <a href="#" style={{ color: 'var(--text-color)', fontSize: '1.5rem', transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = '#0077b5'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-color)'}>
                                <FaLinkedin />
                            </a>
                        </p>
                    </div>
                </Tilt>
            </motion.div>
            <footer style={{ textAlign: 'center', marginTop: '5rem', opacity: 0.7 }}>
                <p>&copy; 2026 Soham Rothe. All Rights Reserved.</p>
            </footer>
        </section>
    );
};
