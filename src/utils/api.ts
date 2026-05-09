import axios, { AxiosResponse } from 'axios';
import type { Patient } from '../types/patient';

const API_BASE_URL = 'https://api.fedskillstest.com';
const API_USERNAME = 'coalition';
const API_PASSWORD = 'skills-test';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for authentication
apiClient.interceptors.request.use(
  (config) => {
    const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);
    config.headers.Authorization = `Basic ${credentials}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Authentication failed');
    } else if (error.response?.status >= 500) {
      console.error('Server error occurred');
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout');
    }
    return Promise.reject(error);
  }
);

// API functions
export const patientApi = {
  // Get all patients
  getAllPatients: async (): Promise<Patient[]> => {
    try {
      const response: AxiosResponse<Patient[]> = await apiClient.get('/patients');
      return response.data;
    } catch (error) {
      console.error('Error fetching patients:', error);
      // Return mock data directly when API fails
      return mockPatients;
    }
  },

  // Get patient by ID
  getPatientById: async (id: number): Promise<Patient> => {
    try {
      const response: AxiosResponse<Patient> = await apiClient.get(`/patients/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching patient ${id}:`, error);
      throw error;
    }
  },

  // Update patient
  updatePatient: async (id: number, patientData: Partial<Patient>): Promise<Patient> => {
    try {
      const response: AxiosResponse<Patient> = await apiClient.put(`/patients/${id}`, patientData);
      return response.data;
    } catch (error) {
      console.error(`Error updating patient ${id}:`, error);
      throw error;
    }
  },
};

// Mock data for fallback
export const mockPatients: Patient[] = [
  {
    id: 1,
    name: "Jessica Taylor",
    age: 28,
    gender: "Female",
    phone: "(415) 555-1234",
    email: "jessica.taylor@example.com",
    location: "San Francisco, CA",
    avatar: "https://picsum.photos/seed/jessica/100/100",
    diagnosis_history: [
      {
        month: "October",
        year: 2023,
        blood_pressure: { systolic: 120, diastolic: 80 },
        heart_rate: 72,
        temperature: 98.6,
        respiratory_rate: 16
      },
      {
        month: "November",
        year: 2023,
        blood_pressure: { systolic: 118, diastolic: 78 },
        heart_rate: 70,
        temperature: 98.4,
        respiratory_rate: 15
      },
      {
        month: "December",
        year: 2023,
        blood_pressure: { systolic: 122, diastolic: 82 },
        heart_rate: 74,
        temperature: 98.8,
        respiratory_rate: 17
      },
      {
        month: "January",
        year: 2024,
        blood_pressure: { systolic: 119, diastolic: 79 },
        heart_rate: 71,
        temperature: 98.5,
        respiratory_rate: 16
      }
    ],
    diagnostic_list: [
      {
        name: "Hypertension",
        description: "High blood pressure",
        status: "Under Review"
      },
      {
        name: "Type 2 Diabetes",
        description: "Chronic condition",
        status: "Closed"
      },
      {
        name: "Common Cold",
        description: "Viral infection",
        status: "Active"
      }
    ],
    lab_results: [
      {
        name: "Blood Count",
        date: "2024-01-15",
        status: "Completed"
      },
      {
        name: "Metabolic Panel",
        date: "2024-01-10",
        status: "Completed"
      },
      {
        name: "Lipid Panel",
        date: "2024-01-05",
        status: "Pending"
      }
    ]
  },
  {
    id: 2,
    name: "John Smith",
    age: 35,
    gender: "Male",
    phone: "(415) 555-5678",
    email: "john.smith@example.com",
    location: "Oakland, CA",
    avatar: "https://picsum.photos/seed/john/100/100",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: []
  },
  {
    id: 3,
    name: "Emily Johnson",
    age: 42,
    gender: "Female",
    phone: "(415) 555-9012",
    email: "emily.johnson@example.com",
    location: "San Jose, CA",
    avatar: "https://picsum.photos/seed/emily/100/100",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: []
  }
];

export default apiClient;
