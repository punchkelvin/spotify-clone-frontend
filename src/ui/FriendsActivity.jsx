import styled from "styled-components";

const StyledFriendsActivity = styled.div`
  padding: 1.6rem;
  background-color: var(--color-grey-50);
  border-radius: var(--border-radius-md);
  /* height: 100dvh; */
  /* border: 1px solid white; */
`;

function FriendsActivity() {
  return <StyledFriendsActivity>Friend's Activity</StyledFriendsActivity>;
}

export default FriendsActivity;
