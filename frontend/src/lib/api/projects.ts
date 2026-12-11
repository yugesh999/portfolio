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
