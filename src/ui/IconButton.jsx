import styled, { css } from "styled-components";

const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  /* box-shadow: var(--shadow-sm); */
  text-align: left;
  outline: none;

  ${(props) => sizes[props.size]}
  ${(props) => variations[props.variation]}

  /* icon is hidden by default */
  .btn-icon {
    opacity: 0;
    transform: translateX(0.4rem);
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  &:hover .btn-icon {
    opacity: 1;
    transform: translateX(0);
  }
`;

Button.defaultProps = {
  variation: "primary",
  size: "medium",
};

const sizes = {
  small: css`
    font-size: 1rem;
    padding: 0.8rem 1.2rem;
    border: 1px solid white;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
  `,
  large: css`
    font-size: 1.6rem;
  `,
};

const variations = {
  primary: css`
    background-color: var(--color-brand-600);

    &:hover {
      background-color: var(--color-brand-700);
    }
  `,

  secondary: css`
    background-color: var(--color-grey-50);

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
};

export default function IconButton({ children, withIcon, icon, ...rest }) {
  return (
    <Button {...rest}>
      {withIcon && icon && <span className="btn-icon">{icon}</span>}
      <span>{children}</span>
    </Button>
  );
}
