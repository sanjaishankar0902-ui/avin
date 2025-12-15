import { Briefcase, GraduationCap } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    return (
        <section id="experience" className="experience">
            <div className="container">

                <div className="timeline-grid">
                    {/* Experience Column */}
                    <div className="timeline-col">
                        <h3 className="column-title"><Briefcase /> Internship Experience</h3>
                        <div className="timeline">
                            <div className="timeline-item glass">
                                <span className="year">2022 - 2025</span>
                                <h4>Multiple Internships</h4>

                                <div className="timeline-sub-item">
                                    <h5>Cognifyz Technologies</h5>
                                    <span className="duration">3 Months</span>
                                    <p>Web Development and UI/UX Design Internship.</p>
                                </div>

                                <div className="timeline-sub-item">
                                    <h5>Nanlogical Consultancy Services</h5>
                                    <span className="duration">1 Month</span>
                                </div>

                                <div className="timeline-sub-item">
                                    <h5>Retech Solutions</h5>
                                    <span className="duration">3 Days</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Education Column */}
                    <div className="timeline-col">
                        <h3 className="column-title"><GraduationCap /> Education</h3>
                        <div className="timeline">
                            <div className="timeline-item glass">
                                <span className="year">2021 - 2025</span>
                                <h4>B.E - Computer Science Engineering</h4>
                                <h5>IFET College of Engineering</h5>
                                <p className="gpa">GPA: 7.1%</p>
                            </div>

                            <div className="timeline-item glass">
                                <span className="year">2019 - 2020</span>
                                <h4>Biology</h4>
                                <h5>Government HR Secondary School</h5>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experience;
