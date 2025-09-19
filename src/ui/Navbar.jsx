import styled from "styled-components";

const StyledNavbar = styled.nav`
  background-color: transparent;
  display: flex;
  grid-column: 1 / -1;
  padding: 1.2rem;
  background-color: var(--color-grey-0);
`;
function Navbar({ children }) {
  return <StyledNavbar>{children}</StyledNavbar>;
}

export default Navbar;
