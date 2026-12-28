import styled from 'styled-components/native';

export const SwitcherRow = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 3px;
`;

export const NavButton = styled.View`
    width: 28px;
    height: 28px;
    border-radius: 14px;
    align-items: center;
    justify-content: center;
    opacity: ${(props) => (props.$disabled ? 0.24 : 1)};
`;

export const MonthText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.text};
    padding-left: 8px;
    padding-right: 8px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
