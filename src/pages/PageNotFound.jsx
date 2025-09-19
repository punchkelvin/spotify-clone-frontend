import styled from "styled-components";
import { useMoveBack } from "../hooks/useMoveBack";

const StyledPageNotFound = styled.main`
  height: 100dvh;
  background-color: var(--color-grey-0);
  color: var(--color-grey-900);

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4.8rem;
`;

const Box = styled.div`
  /* box */
  background-color: var(--color-grey-50);

  padding: 4.8rem;
  flex: 1;
`;

function PageNotFound() {
  const moveback = useMoveBack();

  return (
    <StyledPageNotFound>
      <Box>
        The poage you are looking for could not be found
        <button onClick={useMoveBack}>&larrr; Go back</button>
      </Box>
    </StyledPageNotFound>
  );
}

export default PageNotFound;
