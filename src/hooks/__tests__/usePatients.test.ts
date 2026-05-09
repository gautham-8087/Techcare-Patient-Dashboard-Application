import { renderHook, waitFor } from '@testing-library/react';
import { usePatients } from '@hooks/usePatients';
import { patientApi, mockPatients } from '@utils/api';

// Mock the API module
jest.mock('@utils/api');
const mockPatientApi = patientApi as jest.Mocked<typeof patientApi>;

describe('usePatients', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with loading state', () => {
    mockPatientApi.getAllPatients.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => usePatients());

    expect(result.current.loading).toBe(true);
    expect(result.current.patients).toEqual([]);
    expect(result.current.selectedPatient).toBe(null);
    expect(result.current.error).toBe(null);
  });

  it('should fetch patients successfully', async () => {
    mockPatientApi.getAllPatients.mockResolvedValue(mockPatients);

    const { result } = renderHook(() => usePatients());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(mockPatientApi.getAllPatients).toHaveBeenCalledTimes(1);
    expect(result.current.patients).toEqual(mockPatients);
    expect(result.current.selectedPatient).toEqual(mockPatients[0]); // Jessica Taylor
    expect(result.current.error).toBe(null);
  });

  it('should handle API errors and use mock data', async () => {
    const errorMessage = 'Network error';
    mockPatientApi.getAllPatients.mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => usePatients());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe(`Failed to load patient data. Using mock data instead.`);
    expect(result.current.patients).toEqual(mockPatients);
    expect(result.current.selectedPatient).toEqual(mockPatients[0]);
  });

  it('should allow selecting a patient', async () => {
    mockPatientApi.getAllPatients.mockResolvedValue(mockPatients);

    const { result } = renderHook(() => usePatients());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const johnSmith = mockPatients[1];
    result.current.setSelectedPatient(johnSmith);

    expect(result.current.selectedPatient).toEqual(johnSmith);
  });

  it('should allow refetching data', async () => {
    mockPatientApi.getAllPatients.mockResolvedValue(mockPatients);

    const { result } = renderHook(() => usePatients());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Reset the mock to test refetch
    mockPatientApi.getAllPatients.mockClear();
    mockPatientApi.getAllPatients.mockResolvedValue(mockPatients);

    await result.current.refetch();

    expect(mockPatientApi.getAllPatients).toHaveBeenCalledTimes(1);
  });

  it('should auto-select Jessica Taylor if available', async () => {
    const patientsWithJessica = [
      { ...mockPatients[1] }, // John Smith first
      { ...mockPatients[0] }, // Jessica Taylor second
    ];
    mockPatientApi.getAllPatients.mockResolvedValue(patientsWithJessica);

    const { result } = renderHook(() => usePatients());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.selectedPatient?.name).toBe('Jessica Taylor');
  });
});
