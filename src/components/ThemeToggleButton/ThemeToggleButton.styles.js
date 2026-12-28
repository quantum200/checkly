import styled from 'styled-components/native';

export const ToggleButton = styled.View`
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: ${(props) => props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;
