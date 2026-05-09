import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PatientList } from '@components/PatientList';
import type { Patient } from '../../types/patient';

const mockPatients: Patient[] = [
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
    lab_results: [],
  },
];

describe('PatientList', () => {
  const mockSelectPatient = jest.fn();

  beforeEach(() => {
    mockSelectPatient.mockClear();
  });

  it('renders patient list with patients', () => {
    render(
      <PatientList
        patients={mockPatients}
        selectedPatient={null}
        onSelectPatient={mockSelectPatient}
      />
    );

    expect(screen.getByText('Patients')).toBeInTheDocument();
    expect(screen.getByText('Jessica Taylor')).toBeInTheDocument();
    expect(screen.getByText('John Smith')).toBeInTheDocument();
    expect(screen.getByText('28, Female')).toBeInTheDocument();
    expect(screen.getByText('35, Male')).toBeInTheDocument();
  });

  it('filters patients based on search query', async () => {
    render(
      <PatientList
        patients={mockPatients}
        selectedPatient={null}
        onSelectPatient={mockSelectPatient}
      />
    );

    const searchInput = screen.getByPlaceholderText('Search patients...');
    fireEvent.change(searchInput, { target: { value: 'Jessica' } });

    await waitFor(() => {
      expect(screen.getByText('Jessica Taylor')).toBeInTheDocument();
      expect(screen.queryByText('John Smith')).not.toBeInTheDocument();
    });
  });

  it('calls onSelectPatient when patient is clicked', () => {
    render(
      <PatientList
        patients={mockPatients}
        selectedPatient={null}
        onSelectPatient={mockSelectPatient}
      />
    );

    const patientElement = screen.getByText('Jessica Taylor');
    fireEvent.click(patientElement);

    expect(mockSelectPatient).toHaveBeenCalledWith(mockPatients[0]);
  });

  it('highlights selected patient', () => {
    render(
      <PatientList
        patients={mockPatients}
        selectedPatient={mockPatients[0]}
        onSelectPatient={mockSelectPatient}
      />
    );

    const patientElements = screen.getAllByText('Jessica Taylor');
    const selectedPatientElement = patientElements.find(el => 
      el.closest('[class*="border-l-4"]')
    );
    
    expect(selectedPatientElement).toBeInTheDocument();
  });

  it('shows no patients message when list is empty', () => {
    render(
      <PatientList
        patients={[]}
        selectedPatient={null}
        onSelectPatient={mockSelectPatient}
      />
    );

    expect(screen.getByText('No patients found')).toBeInTheDocument();
  });

  it('shows no patients message when search has no results', async () => {
    render(
      <PatientList
        patients={mockPatients}
        selectedPatient={null}
        onSelectPatient={mockSelectPatient}
      />
    );

    const searchInput = screen.getByPlaceholderText('Search patients...');
    fireEvent.change(searchInput, { target: { value: 'Nonexistent' } });

    await waitFor(() => {
      expect(screen.getByText('No patients found')).toBeInTheDocument();
    });
  });
});
