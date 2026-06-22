import Navigation from '@/components/Navigation';
import { useState } from 'react';
import { Mail, Phone, User } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    visitorName: '',
    phoneNumber: '',
    subject: '',
    comments: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Wait for tRPC to be ready
  const utils = trpc.useUtils();
  const isReady = !!utils;

  const submitContactForm = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success('Thank you! Your message has been sent successfully.');
      setFormData({
        visitorName: '',
        phoneNumber: '',
        subject: '',
        comments: '',
      });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to send message. Please try again.');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.visitorName || !formData.phoneNumber || !formData.subject || !formData.comments) {
      toast.error('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactForm.mutateAsync(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-green-100">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white/40 backdrop-blur-sm border-b border-white/20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Have questions about the course? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            {/* Student Information */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-2xl p-8 shadow-sm sticky top-24">
                <h2 className="text-2xl font-bold text-slate-700 mb-8">Student Information</h2>

                <div className="space-y-8">
                  {/* Name */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center">
                      <User className="text-purple-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">Name</p>
                      <p className="text-lg font-semibold text-slate-700 mt-1">Skip</p>
                    </div>
                  </div>

                  {/* Registration Number */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center">
                      <Mail className="text-pink-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">Registration Number</p>
                      <p className="text-lg font-semibold text-slate-700 mt-1">REG-2024-001</p>
                    </div>
                  </div>

                  {/* Department */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-200 flex items-center justify-center">
                      <Phone className="text-green-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">Department</p>
                      <p className="text-lg font-semibold text-slate-700 mt-1">Computer Science</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-200">
                  <p className="text-sm text-slate-500">
                    For course-related inquiries, please use the contact form on the right.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-700 mb-8">Send us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="visitorName" className="block text-sm font-semibold text-slate-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="visitorName"
                      name="visitorName"
                      value={formData.visitorName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  {/* Phone Number Field */}
                  <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  {/* Comments Field */}
                  <div>
                    <label htmlFor="comments" className="block text-sm font-semibold text-slate-700 mb-2">
                      Comments *
                    </label>
                    <textarea
                      id="comments"
                      name="comments"
                      value={formData.comments}
                      onChange={handleChange}
                      placeholder="Please share your message or question..."
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all resize-none"
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-purple-400 hover:bg-purple-500 disabled:bg-slate-300 text-white font-semibold rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>

                  <p className="text-sm text-slate-500 text-center">
                    All fields marked with * are required.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-700/5 border-t border-slate-200/20 py-8">
        <div className="container text-center text-slate-600">
          <p>© 2024 Web Programming Course. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
