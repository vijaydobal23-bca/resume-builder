import { ApiResponse } from "@/types/api.types";

const BASE_URL = "";

async function request<T = ApiResponse>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });
  const data: T = await res.json();
  return data;
}

// ===== AUTH =====
export async function loginUser(email: string, password: string) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
  mobile: string
) {
  return request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, mobile }),
  });
}

// ===== RESUME =====
export async function createResume() {
  return request("/api/resume/create", {
    method: "POST",
  });
}

export async function getResume(resumeId: string) {
  return request(`/api/resume/${resumeId}`);
}

export async function updateResume(resumeId: string, data: object) {
  return request(`/api/resume/${resumeId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// ===== AI =====
export async function generateSummary(
  jobTitle: string,
  experienceLevel: string,
  skills: string[]
) {
  return request("/api/ai/generate-summery", {
    method: "POST",
    body: JSON.stringify({ jobTitle, experienceLevel, skills }),
  });
}

export async function generateSkills(
  jobTitle: string,
  exprienceLevel: string
) {
  return request("/api/ai/generate-skills", {
    method: "POST",
    body: JSON.stringify({ jobTitle, exprienceLevel }),
  });
}

export async function generateProjectDescription(
  jobTitle: string,
  exprienceLevel: string,
  yearsOfExperience: number,
  techStack: string[]
) {
  return request("/api/ai/generate-project-description", {
    method: "POST",
    body: JSON.stringify({ jobTitle, exprienceLevel, yearsOfExperience, techStack }),
  });
}

export async function generateExperienceDescription(
  jobRole: string,
  exprienceLevel: string,
  yearsOfExperience: number,
  techStack: string[]
) {
  return request("/api/ai/generate-experience-description", {
    method: "POST",
    body: JSON.stringify({ jobRole, exprienceLevel, yearsOfExperience, techStack }),
  });
}

export async function improveContent(content: string) {
  return request("/api/ai/improve-content", {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export async function getAtsScore(resumeText: string) {
  return request("/api/ai/ats-score", {
    method: "POST",
    body: JSON.stringify({ resumeText }),
  });
}
