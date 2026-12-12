export type Project = {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  github_url: string | null;
  live_url: string | null;
  created_at: string;
};

type ApiResponse<T> = {
  success: boolean;
  data: T;
};

type ApiErrorResponse = {
  success: false;
  message: string;
};

export async function getProjects(): Promise<ApiResponse<Project[]>> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/projects`
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();

    throw new Error(errorData.message);
  }

  return response.json() as Promise<ApiResponse<Project[]>>;
}

// for admin to create, update and delete projects

export type ProjectInput = {
  title: string;
  description: string;
  image_url?: string | null;
  github_url?: string | null;
  live_url?: string | null;
};

export async function createProject(
  data: ProjectInput
): Promise<ApiResponse<Project>> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/projects`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }

  return response.json();
}

export async function updateProject(
  id: number,
  data: Partial<ProjectInput>
): Promise<ApiResponse<Project>> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }

  return response.json();
}

export async function deleteProject(id: number): Promise<void> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`,
    { method: "DELETE", credentials: "include" }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }
}
