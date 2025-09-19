import styled from "styled-components";
import PlaylistItem from "./PlaylistItem";
import { playListData } from "../../data/Playlist";
import PlaylistHeader from "./PlaylistHeader";
import { useUIProvider } from "../../context/UIContext";
import { SIDEBAR_STATE } from "../../utils/constants";

const StyledPlaylist = styled.ul`
  display: flex;
  flex-direction: column;

  overflow-y: auto;
  overflow-x: hidden;
  transition: width 0.3s ease;
  border-radius: var(--border-radius-md);
  padding: 1.2rem;

  /* Hidden scrollbar by default */
  scrollbar-color: transparent transparent;

  &:hover {
    scrollbar-color: var(--color-grey-100) transparent;
  }
`;

function Playlist() {
  const { sidebarState } = useUIProvider();
  const isIcon = sidebarState === SIDEBAR_STATE.ICON;

  return (
    <>
      {!isIcon && <PlaylistHeader />}

      <StyledPlaylist>
        {playListData.items.map((item) => (
          <PlaylistItem type="list" item={item} key={item.id} />
        ))}
      </StyledPlaylist>
    </>
  );
}

export default Playlist;
