import styled from "styled-components";
import Sidebar from "../ui/Sidebar";
import MainContent from "../ui/MainContent";
import FriendsActivity from "../ui/FriendsActivity";

import { useUIProvider } from "../context/UIContext";

const COLUMNS = {
  icon: "auto 1fr 25vw",
  normal: "minmax(300px, 20vw) 1fr 25vw",
  expanded: "minmax(300px, 20vw) 1fr 25vw",
};

const StyledHome = styled.div`
  background-color: var(--color-grey-0);
  display: grid;
  grid-template-columns: ${({ $state }) => COLUMNS[$state] ?? COLUMNS.normal};
  grid-template-rows: auto 1fr;
  /* height: 100dvh; */
  gap: 1rem;
  overflow: hidden;
`;

function Homepage() {
  const { sidebarState } = useUIProvider();

  return (
    <StyledHome $state={sidebarState}>
      <Sidebar />
      <MainContent />
      <FriendsActivity />
    </StyledHome>
  );
}

export default Homepage;
