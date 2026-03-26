import type { CapsuleCreate, CapsuleResponse, CapsuleListResponse } from "@/types/capsule";
import { apiFetch } from "./api";

export async function createCapsule(data: CapsuleCreate): Promise<CapsuleResponse> {
  return apiFetch("/capsule", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getCapsuleList(): Promise<CapsuleListResponse> {
  return apiFetch("/capsule");
}

export async function openCapsule(capsuleId: number): Promise<CapsuleResponse> {
  return apiFetch(`/capsule/${capsuleId}/open`, {
    method: "POST",
  });
}
