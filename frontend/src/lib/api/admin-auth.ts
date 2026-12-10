type Admin = {
  id: number;
  email: string;
};

type AdminLoginResponse = {
  success: boolean;
  message: string;
  admin: Admin;
};

type AdminLoginCredentials = {
  email: string;
  password: string;
};

type ApiErrorResponse = {
  success: false;
  message: string;
};

export async function loginAdmin(
  credentials: AdminLoginCredentials
): Promise<AdminLoginResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/login`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }

  return response.json() as Promise<AdminLoginResponse>;
}

export async function logoutAdmin(): Promise<void> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/logout`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }
}


type AdminMeResponse = {
  success: boolean;
  admin: Admin;
};

export async function getCurrentAdmin(): Promise<AdminMeResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/me`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }

  return response.json() as Promise<AdminMeResponse>;
}
