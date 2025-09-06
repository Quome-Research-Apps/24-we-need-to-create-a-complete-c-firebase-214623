import type { Client, Project, TimeEntry } from './types';

export const clients: Client[] = [
  { id: '1', name: 'Innovate Corp' },
  { id: '2', name: 'Quantum Solutions' },
  { id: '3', name: 'Starlight Enterprises' },
  { id: '4', name: 'Apex Industries' },
];

export const projects: Project[] = [
  { id: 'p1', name: 'IC-2024-01 Patent Filing', clientId: '1' },
  { id: 'p2', name: 'IC-2024-02 Merger & Acquisition', clientId: '1' },
  { id: 'p3', name: 'QS-Litigation-A', clientId: '2' },
  { id: 'p4', name: 'SE-Contract-Review', clientId: '3' },
  { id: 'p5', name: 'General Counsel', clientId: '4' },
];

export const timeEntries: TimeEntry[] = [
  {
    id: 't1',
    client: 'Innovate Corp',
    project: 'IC-2024-02 Merger & Acquisition',
    date: '2024-07-22',
    duration: '02:30:00',
    description: 'Drafted due diligence report for Q3 financial review.',
    isBillable: true,
  },
  {
    id: 't2',
    client: 'Quantum Solutions',
    project: 'QS-Litigation-A',
    date: '2024-07-22',
    duration: '01:15:00',
    description: 'Client call to discuss deposition strategy and key witness preparation.',
    isBillable: true,
  },
  {
    id: 't3',
    client: 'Starlight Enterprises',
    project: 'SE-Contract-Review',
    date: '2024-07-21',
    duration: '00:45:00',
    description: 'Reviewed and revised non-disclosure agreement.',
    isBillable: true,
  },
  {
    id: 't4',
    client: 'Apex Industries',
    project: 'General Counsel',
    date: '2024-07-21',
    duration: '03:00:00',
    description: 'Internal meeting regarding 2025 strategic planning and risk assessment.',
    isBillable: false,
  },
    {
    id: 't5',
    client: 'Innovate Corp',
    project: 'IC-2024-01 Patent Filing',
    date: '2024-07-20',
    duration: '04:00:00',
    description: 'Conducted prior art search and analysis for new invention disclosure.',
    isBillable: true,
  },
];
