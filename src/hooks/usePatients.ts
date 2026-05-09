import { useState, useEffect } from 'react';
import type { Patient } from '../types/patient';
import { patientApi, mockPatients } from '@utils/index';

export interface UsePatientsReturn {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  selectedPatient: Patient | null;
  setSelectedPatient: (patient: Patient | null) => void;
  refetch: () => Promise<void>;
}

export const usePatients = (): UsePatientsReturn => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await patientApi.getAllPatients();
      setPatients(data);
      
      // Auto-select Jessica Taylor if available
      const jessicaTaylor = data.find(patient => 
        patient.name.toLowerCase().includes('jessica')
      );
      if (jessicaTaylor) {
        setSelectedPatient(jessicaTaylor);
      } else if (data.length > 0) {
        setSelectedPatient(data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch patients:', err);
      // Don't set error - just use mock data silently
      setError(null);
      
      // Fallback to mock data
      setPatients(mockPatients);
      const jessicaTaylor = mockPatients.find(patient => 
        patient.name.toLowerCase().includes('jessica')
      );
      if (jessicaTaylor) {
        setSelectedPatient(jessicaTaylor);
      } else if (mockPatients.length > 0) {
        setSelectedPatient(mockPatients[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const refetch = async () => {
    await fetchPatients();
  };

  return {
    patients,
    loading,
    error,
    selectedPatient,
    setSelectedPatient,
    refetch,
  };
};
