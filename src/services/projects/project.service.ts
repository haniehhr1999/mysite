import api from "@/services/api";
import type { ApiResponse } from "@/types/api";
import type {
  Project,
  CreateProjectData,
  UpdateProjectData,
} from "@/types/project";
const PROJECTS_ENDPOINT = "/projects";

export async function getProjects(): Promise<Project[]> {
  const response = await api.get<ApiResponse<Project[]>>(PROJECTS_ENDPOINT);
  return response.data.data;
}

export async function getProjectById(id: number | string): Promise<Project> {
  const response = await api.get<ApiResponse<Project>>(
    `${PROJECTS_ENDPOINT}/${id}`,
  );

  return response.data.data;
}

export async function addProject( projectData: CreateProjectData ): Promise<Project> {
  const response = await api.post<ApiResponse<Project>>(
    PROJECTS_ENDPOINT,
    projectData,
  );

  return response.data.data;
}

export async function editProject(
  id: number | string,
  projectData: UpdateProjectData,
): Promise<Project> {
  const response = await api.patch<ApiResponse<Project>>(
    `${PROJECTS_ENDPOINT}/${id}`,
    projectData,
  );

  return response.data.data;
}

export async function deleteProject(id: number | string): Promise<void> {
  await api.delete(`${PROJECTS_ENDPOINT}/${id}`);
}
