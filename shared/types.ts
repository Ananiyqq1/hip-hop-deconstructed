// Shared API contracts between frontend and backend services
// Extend these interfaces as endpoints are implemented.

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: string;
  coverUrl: string;
  description: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  albumId: string;
  duration: number;
  audioUrl: string;
}

export interface LyricLine {
  id: string;
  trackId: string;
  text: string;
  startTime: number;
  endTime: number;
  rhymeScheme: string;
  lineNumber: number;
}

export interface AnalysisSlice {
  id: string;
  trackId: string;
  analysisType: string;
  data: unknown;
  createdAt: string;
}

export interface Favorite {
  userId: string;
  trackId?: string;
  albumId?: string;
}

export interface PlaybackHistoryEntry {
  userId: string;
  trackId: string;
  playCount: number;
  lastPlayed: string;
}
