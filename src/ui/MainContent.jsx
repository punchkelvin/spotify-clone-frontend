import styled from "styled-components";

const StyledMainContent = styled.main`
  padding: 1.6rem;
  transition: filter 0.3s ease;
  height: 100%;
  background-color: var(--color-grey-50);
  border-radius: var(--border-radius-md);
`;

function MainContent() {
  return <StyledMainContent></StyledMainContent>;
}

export default MainContent;
