export type Experience = {
  id: string;
  title: string;
  company: string;
  start?: string;
  end?: string;
  description?: string;
};

export type Education = {
  id: string;
  school?: string;
  degree?: string;
  start?: string;
  end?: string;
  notes?: string;
};

export type ResumeData = {
  fullName: string;
  title: string;
  summary: string;
  skills: string[];
  experiences: Experience[];
  educations: Education[];      // <- now an array
  certifications: string[];    // <- new list of certifications
  contact: string;
};
