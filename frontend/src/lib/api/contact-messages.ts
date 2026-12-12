// for submitting from visiters
type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactMessageResponse = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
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

export async function sendContactMessage(
  data: ContactMessage
): Promise<ApiResponse<ContactMessageResponse>> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/contact-messages`,
    {
      method: "POST",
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

  return response.json() as Promise<ApiResponse<ContactMessageResponse>>;
}

// for admin to see and delete contact  messages
export type AdminContactMessage = {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  created_at: string;
};

export async function getContactMessages(): Promise<
  ApiResponse<AdminContactMessage[]>
> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/contact-messages`,
    { credentials: "include" }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }

  return response.json();
}

export async function deleteContactMessage(id: number): Promise<void> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/contact-messages/${id}`,
    { method: "DELETE", credentials: "include" }
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new Error(errorData.message);
  }
}