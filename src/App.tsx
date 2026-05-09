import * as React from 'react';
import { usePatients } from '@hooks/index';
import { Header, PatientList, BloodPressureChart, DiagnosticList, LabResults, PatientProfile } from '@components/index';
import { useKeyboardShortcuts } from '@hooks/useKeyboardShortcuts';

const App: React.FC = () => {
  const { 
    patients, 
    loading, 
    error, 
    selectedPatient, 
    setSelectedPatient 
  } = usePatients();

  const exportPatientData = () => {
    if (!selectedPatient) return;
    
    const exportData = {
      patient: {
        name: selectedPatient.name,
        age: selectedPatient.age,
        gender: selectedPatient.gender,
        contact: {
          phone: selectedPatient.phone,
          email: selectedPatient.email,
          location: selectedPatient.location
        }
      },
      diagnosis_history: selectedPatient.diagnosis_history || [],
      diagnostic_list: selectedPatient.diagnostic_list || [],
      lab_results: selectedPatient.lab_results || [],
      export_date: new Date().toISOString(),
      exported_by: 'TechCare Patient Dashboard v2.0'
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `patient-data-${selectedPatient.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const printPatientReport = () => {
    window.print();
  };

  // Keyboard shortcuts
  const shortcuts = [
    {
      key: 'e',
      ctrlKey: true,
      action: exportPatientData,
      description: 'Export patient data'
    },
    {
      key: 'p',
      ctrlKey: true,
      action: printPatientReport,
      description: 'Print patient report'
    },
    {
      key: 'f',
      ctrlKey: true,
      action: () => {
        const searchInput = document.querySelector('input[placeholder="Search patients..."]') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      },
      description: 'Focus search'
    },
    {
      key: 'Escape',
      action: () => {
        const searchInput = document.querySelector('input[placeholder="Search patients..."]') as HTMLInputElement;
        if (searchInput) {
          searchInput.value = '';
          searchInput.dispatchEvent(new Event('input'));
        }
      },
      description: 'Clear search'
    }
  ];

  useKeyboardShortcuts(shortcuts);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading patient data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
            <p className="font-medium">Warning: {error}</p>
            <p className="text-sm mt-1">Using mock data for demonstration</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header onExport={exportPatientData} onPrint={printPatientReport} />
      
      <div className="flex h-screen pt-16">
        {/* Left Sidebar - Patient List */}
        <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <PatientList
            patients={patients}
            selectedPatient={selectedPatient}
            onSelectPatient={setSelectedPatient}
          />
        </div>

        {/* Center Section - Main Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {selectedPatient ? (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Diagnosis History
                </h2>
                <BloodPressureChart data={selectedPatient.diagnosis_history} />
              </div>

              <DiagnosticList diagnostics={selectedPatient.diagnostic_list} />
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500 dark:text-gray-400">
                Select a patient to view their information
              </p>
            </div>
          )}
        </div>

        {/* Right Section - Patient Profile & Lab Results */}
        <div className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-y-auto">
          {selectedPatient ? (
            <div className="p-6 space-y-6">
              <PatientProfile patient={selectedPatient} />
              <LabResults labResults={selectedPatient.lab_results} />
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500 dark:text-gray-400">
                No patient selected
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
