
import { MoreHorizontal, Heart, Share2, ListMusic, Type } from 'lucide-react';
import { Song } from '@/types/song';
import { useFavorites } from '@/hooks/useFavorites';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

interface FloatingPlayerMenuProps {
  currentSong: Song;
  onShowLyrics: () => void;
}

const FloatingPlayerMenu = ({ currentSong, onShowLyrics }: FloatingPlayerMenuProps) => {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="bg-card/90 backdrop-blur-sm rounded-t-2xl p-2 mb-0 border border-border border-b-0">
      <Menubar className="bg-transparent border-none">
        <MenubarMenu>
          <MenubarTrigger className="text-foreground hover:text-primary">
            <MoreHorizontal size={16} />
          </MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toggleFavorite(currentSong.id)}>
              <Heart 
                size={16} 
                className={`mr-2 ${isFavorite(currentSong.id) ? 'fill-red-500 text-red-500' : ''}`} 
              />
              {isFavorite(currentSong.id) ? 'Remove from Favorites' : 'Add to Favorites'}
            </MenubarItem>
            {currentSong.lyrics && (
              <MenubarItem onClick={onShowLyrics}>
                <Type size={16} className="mr-2" />
                Show Lyrics
              </MenubarItem>
            )}
            <MenubarItem>
              <ListMusic size={16} className="mr-2" />
              Add to Playlist
            </MenubarItem>
            <MenubarItem>
              <Share2 size={16} className="mr-2" />
              Share
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
};

export default FloatingPlayerMenu;
