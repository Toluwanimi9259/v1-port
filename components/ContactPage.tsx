import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS } from '../constants';
import SocialIcons from './SocialIcons';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const mailtoLink = `mailto:${SOCIAL_LINKS.find(link => link.name === 'Email')?.url.replace('mailto:', '')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}
Email: ${email}
Message: ${message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute right-10 bottom-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center"
        >
          Get In Touch
          <span className="block w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full"></span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 60 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-1.5 h-6 bg-cyan-500 rounded-full mr-3 block"></span>
              Contact Information
            </h3>
            <div className="space-y-5">
              {SOCIAL_LINKS.map(link => (
                <motion.div 
                  key={link.name} 
                  whileHover={{ x: 5 }}
                  className="flex items-center text-neutral-300 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-800/80 border border-gray-700/50 flex items-center justify-center mr-4 group-hover:border-cyan-500/30 group-hover:bg-gray-800 transition-colors duration-200">
                    <SocialIcons icon={link.icon} className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300" />
                  </div>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 text-sm font-mono transition-colors duration-200 break-all">
                    {link.name === 'Email' ? link.url.replace('mailto:', '') : link.url}
                  </a>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 text-neutral-400 leading-relaxed text-sm">
              I'm always open to discussing new projects, opportunities, or partnerships. Feel free to reach out!
            </p>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 60 }}
            className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-lg shadow-xl border border-gray-800"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3.5 rounded bg-gray-950/40 text-white border border-gray-800 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none transition-all duration-200"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3.5 rounded bg-gray-950/40 text-white border border-gray-800 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none transition-all duration-200"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3.5 rounded bg-gray-950/40 text-white border border-gray-800 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none transition-all duration-200"
                  required
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-3.5 rounded bg-gray-950/40 text-white border border-gray-800 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none transition-all duration-200 resize-none"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-cyan-500 text-white font-semibold py-3.5 px-8 rounded-lg hover:bg-cyan-400 transition-colors duration-200 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
