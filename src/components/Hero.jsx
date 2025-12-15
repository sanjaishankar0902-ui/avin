import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="greeting">Hello, I'm</span>
                    <h1>Sanjai S</h1>
                    <h2>Frontend Developer & <span className="gradient-text">UI/UX Designer</span></h2>
                    <p>
                        Creative and detail-oriented developer interacting with Android systems hands-free.
                        Skilled in transforming design concepts into functional, visually appealing digital experiences.
                    </p>

                    <div className="cta-buttons">
                        <a href="#projects" className="btn primary">View My Work <ArrowRight size={18} /></a>
                        <a href="#contact" className="btn secondary">Contact Me</a>
                    </div>

                    <div className="social-links">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                        <a href="mailto:sanjaishankar0902@gmail.com"><Mail /></a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="blob"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
