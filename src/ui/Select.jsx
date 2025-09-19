import styled from "styled-components";

const StyledSelect = styled.select`
  background-color: var(--color-grey-50);
  border: none;
`;

function Select() {
  return (
    <StyledSelect>
      <option>1</option>
    </StyledSelect>
  );
}

export default Select;
