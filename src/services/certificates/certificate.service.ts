import api from "@/services/api";
import type { ApiResponse } from "@/types/api";
import type {
  Certificate,
  CreateCertificateData,
  UpdateCertificateData,
} from "@/types/certificate";

const CERTIFICATES_ENDPOINT = "/certificates";

export async function getCertificates(): Promise<Certificate[]> {
  const response = await api.get<ApiResponse<Certificate[]>>(
    CERTIFICATES_ENDPOINT,
  );
  return response.data.data;
}

export async function getCertificateById(
  id: number | string,
): Promise<Certificate> {
  const response = await api.get<ApiResponse<Certificate>>(
    `${CERTIFICATES_ENDPOINT}/${id}`,
  );
  return response.data.data;
}

export async function addCertificate(
  data: CreateCertificateData,
): Promise<Certificate> {
  const response = await api.post<ApiResponse<Certificate>>(
    CERTIFICATES_ENDPOINT,
    data,
  );
  return response.data.data;
}

export async function editCertificate(
  id: number | string,
  data: UpdateCertificateData,
): Promise<Certificate> {
  const response = await api.patch<ApiResponse<Certificate>>(
    `${CERTIFICATES_ENDPOINT}/${id}`,
    data,
  );
  return response.data.data;
}

export async function deleteCertificate(id: number | string): Promise<void> {
  await api.delete(`${CERTIFICATES_ENDPOINT}/${id}`);
}
