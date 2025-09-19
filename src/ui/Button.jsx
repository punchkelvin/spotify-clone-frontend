import styled, { css } from "styled-components";

const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  /* box-shadow: var(--shadow-sm); */
  text-align: left;
  outline: none;
  /* background-color: ${(props) => props.backgroundColor}; */

  ${(props) => sizes[props.size]}
  ${(props) => variations[props.variation]}

  &:hover {
    background-color: var(--color-grey-100);
  }
`;

Button.defaultProps = {
  // variation: "primary",
  size: "medium",
};

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.8rem 1.2rem;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
  `,
  // large: css`
  //   font-size: 1.6rem;
  // `,
};

const variations = {
  primary: css`
    /* background-color: var(--color-brand-600); */

    &:hover {
      background-color: var(--color-brand-700);
    }
  `,

  secondary: css`
    background-color: var(--color-grey-100);

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
};

export default Button;
