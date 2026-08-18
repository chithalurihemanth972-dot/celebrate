export interface SendCongratulationsRequest {
  name: string;
  email: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  name?: string;
}

export async function sendCongratulations(
  data: SendCongratulationsRequest
): Promise<ApiResponse> {
  try {
    const response = await fetch("/api/send-congratulations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result: ApiResponse = await response.json();
    return result;
  } catch {
    return {
      success: false,
      message: "Unable to connect to the server. Please try again.",
    };
  }
}

