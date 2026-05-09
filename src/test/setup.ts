import '@testing-library/jest-dom';

// Mock Chart.js
jest.mock('react-chartjs-2', () => ({
  Line: () => null,
}));

// Mock API
jest.mock('@utils/api', () => ({
  patientApi: {
    getAllPatients: jest.fn(),
    getPatientById: jest.fn(),
    updatePatient: jest.fn(),
  },
  mockPatients: [
    {
      id: 1,
      name: "Jessica Taylor",
      age: 28,
      gender: "Female",
      phone: "(415) 555-1234",
      email: "jessica.taylor@example.com",
      location: "San Francisco, CA",
      avatar: "https://picsum.photos/seed/jessica/100/100",
      diagnosis_history: [],
      diagnostic_list: [],
      lab_results: [],
    }
  ],
}));

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});
