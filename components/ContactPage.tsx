import React, { useState } from 'react';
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
    <section className="py-12 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
          Get In Touch
        </h2>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left Column: Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
            <div className="space-y-4">
              {SOCIAL_LINKS.map(link => (
                <div key={link.name} className="flex items-center text-neutral-300">
                  <SocialIcons icon={link.icon} className="w-6 h-6 mr-3 text-cyan-400" />
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
                    {link.name === 'Email' ? link.url.replace('mailto:', '') : link.url}
                  </a>
                </div>
              ))}
            </div>
            <p className="mt-8 text-neutral-400">
              I'm always open to discussing new projects, opportunities, or partnerships. Feel free to reach out!
            </p>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-500 focus:ring focus:ring-cyan-500 focus:ring-opacity-50"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-500 focus:ring focus:ring-cyan-500 focus:ring-opacity-50"
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-500 focus:ring focus:ring-cyan-500 focus:ring-opacity-50"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-500 focus:ring focus:ring-cyan-500 focus:ring-opacity-50"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-cyan-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
