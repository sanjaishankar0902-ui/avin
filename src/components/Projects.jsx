import { ExternalLink } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Blind Assistant Android App',
            description: 'Voice-controlled mobile app designed for visually impaired users to interact with Android systems hands-free.',
            tags: ['Android', 'Voice Control', 'Accessibility']
        },
        {
            title: 'Media Player Controller',
            description: 'Created a gesture-based media control system using computer vision to control playback without touch.',
            tags: ['Computer Vision', 'Python', 'Gestures']
        },
        {
            title: 'Leaf Illness Detection',
            description: 'Used machine learning to detect and classify plant diseases via leaf images with high accuracy.',
            tags: ['Machine Learning', 'Image Processing']
        },
        {
            title: 'Driver Distraction Detection',
            description: 'Real-time monitoring system to detect driver drowsiness or alcohol influence using sensor input and ML.',
            tags: ['IoT', 'Sensors', 'Real-time']
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card glass">
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                                {/* Dummy link since no URLs provided */}
                                <a href="#" className="project-link">
                                    View Project <ExternalLink size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
