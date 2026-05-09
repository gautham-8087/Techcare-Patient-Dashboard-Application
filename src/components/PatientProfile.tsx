import * as React from 'react';
import type { Patient } from '../types/patient';
import { Phone, MapPin, Mail, User } from 'lucide-react';

interface PatientProfileProps {
  patient: Patient;
  className?: string;
}

export const PatientProfile: React.FC<PatientProfileProps> = ({ 
  patient, 
  className 
}) => {
  const exportPatientData = () => {
    const exportData = {
      patient: {
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        contact: {
          phone: patient.phone,
          email: patient.email,
          location: patient.location
        }
      },
      diagnosis_history: patient.diagnosis_history || [],
      diagnostic_list: patient.diagnostic_list || [],
      lab_results: patient.lab_results || [],
      export_date: new Date().toISOString(),
      exported_by: 'TechCare Patient Dashboard v2.0'
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `patient-data-${patient.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex items-center mb-6">
        {patient.avatar ? (
          <img
            src={patient.avatar}
            alt={patient.name}
            className="w-20 h-20 rounded-full object-cover"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
            <User className="w-10 h-10 text-gray-500 dark:text-gray-400" />
          </div>
        )}
        <div className="ml-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {patient.name}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {patient.age}, {patient.gender}
          </p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <Phone className="w-4 h-4 mr-3" />
          <span>{patient.phone}</span>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <MapPin className="w-4 h-4 mr-3" />
          <span>{patient.location}</span>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <Mail className="w-4 h-4 mr-3" />
          <span>{patient.email}</span>
        </div>
      </div>

      <button
        onClick={exportPatientData}
        className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors"
      >
        Export Patient Data
      </button>
    </div>
  );
};
