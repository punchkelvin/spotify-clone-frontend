import { HiMiniMusicalNote, HiMusicalNote } from "react-icons/hi2";
import styled, { css } from "styled-components";
import Button from "./Button";

export const StyledImage = styled.div`
  ${(prop) => sizes[prop.size]}
  background-color: var(--color-grey-100);
  border-radius: var(--border-radius-sm);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
`;

const StyledDefaultImage = styled.div`
  font-size: 3rem;
  line-height: 1; /* 避免文字基线影响垂直居中 */
`;

const sizes = {
  small: css`
    min-width: 6rem;
    min-height: 6rem;
  `,
  medium: css`
    min-width: 30rem;
    min-height: 30rem;
  `,
  large: css`
    min-width: 64rem;
    min-height: 64rem;
  `,
};

function Image({ img, imgAlt, size }) {
  return (
    <StyledImage size={size}>
      {img === null ? (
        <StyledDefaultImage fontSize={size}>
          <HiMusicalNote />
        </StyledDefaultImage>
      ) : (
        <img src={img} alt={imgAlt} />
      )}
    </StyledImage>
  );
}

export default Image;
