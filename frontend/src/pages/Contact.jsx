import React, { useState } from 'react';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon, 
  PaperAirplaneIcon, 
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const contactInfo = [
    {
      icon: PhoneIcon,
      title: 'Phone',
      detail: '+1 (555) 123-4567',
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      icon: EnvelopeIcon,
      title: 'Email',
      detail: 'support@trackmybus.com',
      gradient: 'from-indigo-500 to-blue-500'
    },
    {
      icon: MapPinIcon,
      title: 'Office',
      detail: '123 Transit Street, Suite 100\nCity, State 12345',
      gradient: 'from-blue-600 to-indigo-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
              Contact Us
            </h1>
            <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
                Get in touch
              </h3>
              <p className="text-gray-600 mb-8">
                Have questions about our services? Need help with your account? Reach out to us!
              </p>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={index}
                      className="flex items-start space-x-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:shadow-md transform hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className={`flex-shrink-0 h-12 w-12 rounded-lg bg-gradient-to-r ${item.gradient} flex items-center justify-center shadow-md`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 mb-1">{item.title}</p>
                        <p className="text-sm text-gray-600 whitespace-pre-line">{item.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Additional Info Box */}
              <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Office Hours</h4>
                <p className="text-gray-700 text-sm">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-6">
                Send us a message
              </h3>
              
              {submitted ? (
                <div className="rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-6 border-2 border-green-200">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <CheckCircleIcon className="h-8 w-8 text-green-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-green-800 mb-2">
                        Message sent successfully!
                      </h3>
                      <p className="text-sm text-green-700">
                        Thank you for contacting us. We'll get back to you as soon as possible.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-2 border-gray-200 rounded-lg transition-all duration-200 hover:border-blue-300"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-2 border-gray-200 rounded-lg transition-all duration-200 hover:border-blue-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-2 border-gray-200 rounded-lg transition-all duration-200 hover:border-blue-300"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-2 border-gray-200 rounded-lg transition-all duration-200 hover:border-blue-300"
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="w-full flex items-center justify-center py-3 px-6 border border-transparent rounded-lg shadow-lg text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200"
                    >
                      <PaperAirplaneIcon className="mr-2 h-5 w-5" />
                      Send Message
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-xl p-8 border border-blue-100">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6 text-center">
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
              <h4 className="font-semibold text-gray-900 mb-2">How quickly will I get a response?</h4>
              <p className="text-sm text-gray-600">We typically respond within 24 hours during business days.</p>
            </div>
            <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
              <h4 className="font-semibold text-gray-900 mb-2">Do you offer phone support?</h4>
              <p className="text-sm text-gray-600">Yes! Call us during office hours for immediate assistance.</p>
            </div>
            <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
              <h4 className="font-semibold text-gray-900 mb-2">Can I visit your office?</h4>
              <p className="text-sm text-gray-600">Absolutely! We welcome visitors during our office hours.</p>
            </div>
            <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
              <h4 className="font-semibold text-gray-900 mb-2">Is there a help center?</h4>
              <p className="text-sm text-gray-600">Yes, check our documentation for self-service solutions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;