export interface AnalysisSlice {
  id: string;
  trackId: string;
  analysisType: 'rhyme' | 'wordplay' | 'metaphor' | 'technique';
  summary: string;
  insights: string[];
  createdAt: string;
}

export interface LyricLine {
  lineNumber: number;
  text: string;
  startTime: number;
  endTime: number;
  rhyme?: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  albumId: string;
  genre: string;
  year: number;
  duration: number;
  coverUrl: string;
  audioUrl: string;
  stats: {
    bpm: number;
    key: string;
    rhymeComplexity: number;
    playCount: number;
    favorites: number;
  };
  lyrics: LyricLine[];
  analysis: AnalysisSlice[];
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: string;
  coverUrl: string;
  description: string;
  trackIds: string[];
}

export interface Favorite {
  trackId: string;
  addedAt: string;
}

export interface PlaybackHistoryItem {
  trackId: string;
  playedAt: string;
  duration: number;
}

export interface UserProfile {
  id: string;
  username: string;
  avatarUrl: string;
  role: 'listener' | 'curator' | 'admin';
  followers: number;
  following: number;
  joinedAt: string;
}
