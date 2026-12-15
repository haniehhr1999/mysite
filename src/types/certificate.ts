export interface Certificate {
  id: number;
  title: string;
  description: string;
  image: string;
  achievements: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCertificateData {
  title: string;
  description: string;
  image: string;
  achievements?: string[];
}

export type UpdateCertificateData = Partial<CreateCertificateData>;
