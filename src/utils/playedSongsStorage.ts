
/**
 * Utility functions for tracking played songs per device using localStorage
 */

export const getPlayedSongs = (): string[] => {
  try {
    const played = localStorage.getItem('playedSongs');
    return played ? JSON.parse(played) : [];
  } catch (error) {
    console.error('Error reading played songs from localStorage:', error);
    return [];
  }
};

export const markSongAsPlayed = (songId: string): boolean => {
  try {
    const playedSongs = getPlayedSongs();
    if (!playedSongs.includes(songId)) {
      playedSongs.push(songId);
      localStorage.setItem('playedSongs', JSON.stringify(playedSongs));
      return true; // First time playing this song on this device
    }
    return false; // Already played on this device
  } catch (error) {
    console.error('Error saving played song to localStorage:', error);
    return false;
  }
};
