import styled, { css } from "styled-components";
import Image, { StyledImage } from "../../ui/Image";
import { useUIProvider } from "../../context/UIContext";
import { SIDEBAR_STATE } from "../../utils/constants";

const StyledPlaylistItem = styled.li`
  display: flex;
  margin-bottom: 0.2rem;
  border-radius: var(--border-radius-md);
  /* border: 1px solid white; */
  padding: 1.2rem;
  font-size: 1.2rem;

  &:hover {
    background-color: var(--color-grey-100);
  }

  ${(props) => types[props.type]}

  &:hover ${StyledImage} {
    background-color: var(--color-grey-50) !important;
  }
`;

const types = {
  list: css`
    /* background-color: green; */
    align-items: center;
    gap: 1rem;
  `,

  grid: css`
    /* background-color: yellow; */
  `,
};

function PlaylistItem({ item, type }) {
  const { sidebarState } = useUIProvider();
  const isIcon = sidebarState === SIDEBAR_STATE.ICON;

  return (
    <StyledPlaylistItem type={type}>
      <Image
        img={item.images?.[2]?.url ?? null}
        imgAlt={item.name}
        size="small"
      />

      {!isIcon && (
        <div>
          <p>My Playlist #5</p>
          <p>Playlist - {item.owner.display_name}</p>
        </div>
      )}
    </StyledPlaylistItem>
  );
}

export default PlaylistItem;
