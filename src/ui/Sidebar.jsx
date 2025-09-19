import styled from "styled-components";
import SidebarHeader from "../features/sidebar/SidebarHeader";
import Playlist from "../features/playlist/Playlist";
import { useUIProvider } from "../context/UIContext";
import Heading from "./Heading";
import PlaylistHeader from "../features/playlist/PlaylistHeader";
import { SIDEBAR_STATE } from "../utils/constants";

const StyledSidebar = styled.aside`
  height: 100dvh;
  background: var(--color-grey-50);
  border-radius: var(--border-radius-md);
  display: flex;
  flex-direction: column;

  ${({ $state }) =>
    $state === SIDEBAR_STATE.EXPANDED &&
    `
    width: calc(75vw - 1rem);
    
    z-index: 10;
  `}
`;
function Sidebar() {
  const { sidebarState } = useUIProvider();
  return (
    <StyledSidebar $state={sidebarState}>
      <SidebarHeader />

      <Playlist />
    </StyledSidebar>
  );
}

export default Sidebar;
