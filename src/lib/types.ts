export interface TimeEntry {
  id: string;
  client: string;
  project: string;
  date: string;
  duration: string;
  description: string;
  isBillable: boolean;
}

export interface Client {
  id: string;
  name: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
}
