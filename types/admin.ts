export type AudioStatus =
  | "playing"
  | "paused"
  | "completed";

export interface AudioProgressData {
  currentTime: number;
  duration: number;
  percentage: number;
  completed: boolean;
  status: AudioStatus;
  updatedAt: string | null;
}

export interface DashboardActivity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
}

export interface DashboardData {
  totalSubmissions: number;
  totalAnswers: number;
  audio: AudioProgressData | null;
  activities: DashboardActivity[];
  fetchedAt: string;
}

export interface DashboardResponse {
  success: boolean;
  data: DashboardData;
}