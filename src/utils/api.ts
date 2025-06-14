// API utility functions for backend integration

export interface ContactFormData {
  fullName: string;
  email: string;
  company: string;
  industry: string;
  phone?: string;
  projectDetails: string;
  budget?: string;
  timeline?: string;
}

export interface JobApplicationData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  currentSalary?: string;
  expectedSalary?: string;
  noticePeriod?: string;
  coverLetter: string;
  resume?: FileList;
}

export interface NewsletterData {
  email: string;
}

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Contact form submission
export const submitContactForm = async (data: ContactFormData): Promise<void> => {
  await apiRequest('/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

// Job application submission
export const submitJobApplication = async (data: JobApplicationData): Promise<void> => {
  const formData = new FormData();
  
  // Append all form fields
  Object.entries(data).forEach(([key, value]) => {
    if (key === 'resume' && value instanceof FileList && value.length > 0) {
      formData.append('resume', value[0]);
    } else if (value !== undefined && value !== null) {
      formData.append(key, value.toString());
    }
  });

  await fetch(`${API_BASE_URL}/careers/apply`, {
    method: 'POST',
    body: formData,
  });
};

// Newsletter subscription
export const subscribeNewsletter = async (data: NewsletterData): Promise<void> => {
  await apiRequest('/newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

// Get job listings
export const getJobListings = async () => {
  return await apiRequest('/careers/jobs');
};

// Get company statistics
export const getCompanyStats = async () => {
  return await apiRequest('/company/stats');
};

// Get testimonials
export const getTestimonials = async () => {
  return await apiRequest('/testimonials');
};

// Get project portfolio
export const getProjects = async () => {
  return await apiRequest('/projects');
};
