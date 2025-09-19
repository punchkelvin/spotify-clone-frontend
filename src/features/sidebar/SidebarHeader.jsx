import styled, { css } from "styled-components";
import Button from "../../ui/Button";
import Heading from "../../ui/Heading";
import {
  HiArrowsPointingOut,
  HiOutlineArrowLeftEndOnRectangle,
  HiOutlineArrowRightEndOnRectangle,
} from "react-icons/hi2";
import ButtonIcon from "../../ui/ButtonIcon";
import { useUIProvider } from "../../context/UIContext";
import { SIDEBAR_STATE } from "../../utils/constants";

const StyledSidebarHeader = styled.header`
  display: flex;
  gap: 0.2rem;
  background-color: var(--color-grey-50);
  padding: 0.6rem 1.2rem;
  border-radius: var(--border-radius-md);
  justify-content: space-between;

  ${(props) => shadows[props.shadow]}
`;

const shadows = {
  true: css`
    box-shadow: var(--shadow-md);
  `,
};

function SidebarHeader() {
  const { sidebarState, toggleSidebarState } = useUIProvider();
  const isIcon = sidebarState === SIDEBAR_STATE.ICON;
  const isNormal = sidebarState === SIDEBAR_STATE.NORMAL;
  const isExpanded = sidebarState === SIDEBAR_STATE.EXPANDED;

  function handleCollapseNormal() {
    if (isExpanded) return;
    toggleSidebarState(isNormal ? SIDEBAR_STATE.ICON : SIDEBAR_STATE.NORMAL);
  }

  function handleExpandedNormal() {
    toggleSidebarState(
      isNormal ? SIDEBAR_STATE.EXPANDED : SIDEBAR_STATE.NORMAL
    );
  }

  return (
    <StyledSidebarHeader shadow={isIcon}>
      <ButtonIcon onClick={handleCollapseNormal}>
        {isIcon ? (
          <HiOutlineArrowRightEndOnRectangle />
        ) : (
          <HiOutlineArrowLeftEndOnRectangle />
        )}
        {!isIcon && <Heading as="h3"> Your Library</Heading>}
      </ButtonIcon>

      {!isIcon && (
        <ButtonIcon
          variation="secondary"
          size="small"
          onClick={handleExpandedNormal}
        >
          <HiArrowsPointingOut />
        </ButtonIcon>
      )}
    </StyledSidebarHeader>
  );
}

export default SidebarHeader;
