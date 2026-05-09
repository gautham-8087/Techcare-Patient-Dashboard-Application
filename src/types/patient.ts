export interface BloodPressure {
  systolic: number;
  diastolic: number;
}

export interface DiagnosisHistory {
  month: string;
  year: number;
  blood_pressure: BloodPressure;
  heart_rate: number;
  temperature: number;
  respiratory_rate: number;
}

export interface Diagnostic {
  name: string;
  description?: string;
  status: 'Under Review' | 'Closed' | 'Active' | 'Pending';
}

export interface LabResult {
  name: string;
  date: string;
  status: 'Completed' | 'Pending' | 'In Progress';
}

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  location: string;
  avatar: string;
  diagnosis_history: DiagnosisHistory[];
  diagnostic_list: Diagnostic[];
  lab_results: LabResult[];
}

export interface ApiResponse<T> {
  data: T[];
  message?: string;
  status: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    borderWidth: number;
    tension: number;
    fill: boolean;
  }[];
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

export interface NotificationType {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export interface SearchFilters {
  query: string;
  status?: string;
  gender?: string;
  ageRange?: [number, number];
}

export interface ExportData {
  patient: Omit<Patient, 'id'>;
  export_date: string;
  exported_by: string;
  version: string;
}
