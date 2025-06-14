import React from 'react';
import { Building, MapPin, ChevronRight } from 'lucide-react';

interface JobCardProps {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  onApply: (jobTitle: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ 
  title, 
  department, 
  location, 
  type, 
  description, 
  requirements,
  onApply 
}) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">{title}</h3>
        <div className="flex items-center text-slate-600 text-sm space-x-4">
          <span className="flex items-center"><Building className="w-4 h-4 mr-1" />{department}</span>
          <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{location}</span>
          <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs">{type}</span>
        </div>
      </div>
      <button 
        onClick={() => onApply(title)}
        className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 text-sm font-medium"
      >
        Apply Now
      </button>
    </div>
    <p className="text-slate-600 mb-4 leading-relaxed">{description}</p>
    <div className="space-y-2">
      <h4 className="font-semibold text-slate-800 text-sm">Key Requirements:</h4>
      <ul className="text-sm text-slate-600 space-y-1">
        {requirements.map((req, index) => (
          <li key={index} className="flex items-start">
            <ChevronRight className="w-4 h-4 text-amber-500 mr-1 mt-0.5 flex-shrink-0" />
            {req}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default JobCard;