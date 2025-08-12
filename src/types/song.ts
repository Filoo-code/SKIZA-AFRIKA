
export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  file_url?: string;
  cover_url?: string;
  duration?: number;
  play_count?: number;
  lyrics?: string;
}
