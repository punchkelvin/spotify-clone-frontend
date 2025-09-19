import { Outlet } from "react-router-dom";
import Navbar from "../ui/Navbar";
import Logo from "../ui/Logo";
import styled from "styled-components";

const Shell = styled.div`
  height: 100dvh;
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
`;

function AppLayout() {
  return (
    <Shell>
      <Navbar>
        <Logo />
      </Navbar>
      <Outlet />
    </Shell>
  );
}

export default AppLayout;
