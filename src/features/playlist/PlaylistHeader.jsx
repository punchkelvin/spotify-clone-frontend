import styled from "styled-components";
import ButtonIcon from "../../ui/ButtonIcon";
import { HiOutlineSearch } from "react-icons/hi";
import { useState } from "react";
import Input from "../../ui/Input";
import Select from "../../ui/Select";

const StyledPlaylistHeader = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.6rem 1.2rem;
  z-index: 20;
  box-shadow: var(--shadow-md);
`;

const StyledContainer = styled.div`
  display: flex;
`;

function PlaylistHeader() {
  const [displaySearch, setDisplaySearch] = useState(false);

  return (
    <StyledPlaylistHeader>
      <StyledContainer>
        <>
          <ButtonIcon onClick={() => setDisplaySearch((show) => !show)}>
            <HiOutlineSearch />
          </ButtonIcon>
          {displaySearch && (
            <Input placeholder="Search in your library"></Input>
          )}
        </>
      </StyledContainer>

      <Select></Select>
    </StyledPlaylistHeader>
  );
}

export default PlaylistHeader;
