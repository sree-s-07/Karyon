export interface Section {
  _id: string;
  name: string;
  title: string;
  color: string;
  department: 'Paramedical Science' | 'Degree Science';
  backgroundImage?: string | null;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface SectionsByDepartment {
  [department: string]: Section[];
}
