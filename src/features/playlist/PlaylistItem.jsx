import styled, { css } from "styled-components";
import Image, { StyledImage } from "../../ui/Image";
import { useUIProvider } from "../../context/UIContext";
import { SIDEBAR_STATE } from "../../utils/constants";

const StyledPlaylistItem = styled.li`
  ${(props) => types[props.type]}
`;

const types = {
  list: css`
    align-items: center;
    gap: 1rem;
    display: flex;
    margin-bottom: 0.2rem;
    border-radius: var(--border-radius-md);
    padding: 1.2rem;
    font-size: 1.2rem;

    &:hover {
      background-color: var(--color-grey-100);
    }
    &:hover ${StyledImage} {
      background-color: var(--color-grey-50) !important;
    }
  `,

  grid: css`
    /* background-color: yellow; */
  `,
};

const Description = styled.div`
  text-overflow: ellipsis;

  & p:first-child {
    color: yellow;
  }

  & p:last-child {
    color: green;
  }
`;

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
        <Description>
          <p>{item.name}</p>
          <p>Playlist - {item.owner.display_name}</p>
        </Description>
      )}
    </StyledPlaylistItem>
  );
}

export default PlaylistItem;
