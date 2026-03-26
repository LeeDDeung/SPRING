import type { AuthResponse, LoginRequest, RegisterRequest, UserInfo } from "@/types/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001/api/v1";

export async function registerUser(data: RegisterRequest): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "회원가입 중 오류가 발생했습니다." }));
    throw new Error(err.detail || `서버 오류 (${res.status})`);
  }
  return res.json();
}

export async function loginUser(data: LoginRequest): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "로그인 중 오류가 발생했습니다." }));
    throw new Error(err.detail || `서버 오류 (${res.status})`);
  }
  return res.json();
}

export async function googleLogin(idToken: string): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_token: idToken }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Google 로그인 중 오류가 발생했습니다." }));
    throw new Error(err.detail || `서버 오류 (${res.status})`);
  }
  return res.json();
}

export async function getMe(token: string): Promise<UserInfo> {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error("인증이 만료되었습니다.");
  }
  return res.json();
}
