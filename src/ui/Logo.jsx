import styled from "styled-components";

const StyledLogo = styled.div`
  text-align: center;
`;

const Img = styled.img`
  height: 3.2rem;
  width: auto;
`;

function Logo() {
  return (
    <StyledLogo>
      <Img src="/public/Spotify_Primary_Logo_RGB_Green.png" />
    </StyledLogo>
  );
}

export default Logo;
