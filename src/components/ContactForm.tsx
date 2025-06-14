import React from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface ContactFormData {
  fullName: string;
  email: string;
  company: string;
  industry: string;
  phone: string;
  projectDetails: string;
  budget: string;
  timeline: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>();

  const handleFormSubmit = async (data: ContactFormData) => {
    try {
      await onSubmit(data);
      toast.success('Your project inquiry has been submitted successfully!');
      reset();
    } catch (error) {
      toast.error((error as Error).message || 'Failed to submit inquiry. Please try again.');
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
      <h3 className="text-2xl font-bold mb-6 text-white">Start Your Project</h3>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input
              {...register('fullName', { required: 'Full name is required' })}
              type="text"
              placeholder="Full Name *"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:border-amber-400 transition-colors duration-300"
            />
            {errors.fullName && (
              <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>
            )}
          </div>
          <div>
            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              placeholder="Email Address *"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:border-amber-400 transition-colors duration-300"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input
              {...register('company', { required: 'Company name is required' })}
              type="text"
              placeholder="Company Name *"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:border-amber-400 transition-colors duration-300"
            />
            {errors.company && (
              <p className="text-red-400 text-sm mt-1">{errors.company.message}</p>
            )}
          </div>
          <div>
            <select 
              {...register('industry', { required: 'Please select an industry' })}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-amber-400 transition-colors duration-300"
            >
              <option value="">Select Industry *</option>
              <option value="oil-gas">Oil & Gas</option>
              <option value="petrochemical">Petrochemical</option>
              <option value="water">Water Treatment</option>
              <option value="process">Process Industries</option>
              <option value="power">Power Generation</option>
              <option value="other">Other</option>
            </select>
            {errors.industry && (
              <p className="text-red-400 text-sm mt-1">{errors.industry.message}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input
              {...register('phone')}
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:border-amber-400 transition-colors duration-300"
            />
          </div>
          <div>
            <select 
              {...register('budget')}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-amber-400 transition-colors duration-300"
            >
              <option value="">Project Budget</option>
              <option value="under-100k">Under $100K</option>
              <option value="100k-500k">$100K - $500K</option>
              <option value="500k-1m">$500K - $1M</option>
              <option value="1m-5m">$1M - $5M</option>
              <option value="over-5m">Over $5M</option>
            </select>
          </div>
        </div>

        <div>
          <select 
            {...register('timeline')}
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-amber-400 transition-colors duration-300"
          >
            <option value="">Project Timeline</option>
            <option value="urgent">Urgent (Within 1 month)</option>
            <option value="short">Short-term (1-3 months)</option>
            <option value="medium">Medium-term (3-6 months)</option>
            <option value="long">Long-term (6+ months)</option>
          </select>
        </div>
        
        <div>
          <textarea
            {...register('projectDetails', { required: 'Project details are required' })}
            rows={4}
            placeholder="Project Details & Requirements *"
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:border-amber-400 transition-colors duration-300 resize-none"
          ></textarea>
          {errors.projectDetails && (
            <p className="text-red-400 text-sm mt-1">{errors.projectDetails.message}</p>
          )}
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Submitting...
            </>
          ) : (
            <>
              Submit Project Inquiry
              <Send className="w-5 h-5 ml-2" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
