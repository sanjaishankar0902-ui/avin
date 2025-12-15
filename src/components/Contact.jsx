import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-wrapper glass">

                    <div className="contact-info">
                        <h3>Contact Information</h3>
                        <p>Feel free to reach out for collaborations or just a friendly hello</p>

                        <div className="info-item">
                            <Phone className="icon" />
                            <span>9003436753</span>
                        </div>

                        <div className="info-item">
                            <Mail className="icon" />
                            <a href="mailto:sanjaishankar0902@gmail.com">sanjaishankar0902@gmail.com</a>
                        </div>

                        <div className="info-item">
                            <Linkedin className="icon" />
                            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
                        </div>

                        <div className="info-item">
                            <MapPin className="icon" />
                            <span>Available for Remote & On-site work</span>
                        </div>
                    </div>

                    <div className="contact-form-dummy">
                        <form action="mailto:sanjaishankar0902@gmail.com" method="post" encType="text/plain">
                            <div className="form-group">
                                <label>Your Name</label>
                                <input type="text" placeholder="John Doe" required />
                            </div>

                            <div className="form-group">
                                <label>Your Email</label>
                                <input type="email" placeholder="john@example.com" required />
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="5" placeholder="Your message here..." required></textarea>
                            </div>

                            <button type="submit" className="btn primary">Send Message <Send size={16} /></button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
