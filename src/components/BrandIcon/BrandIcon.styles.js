import styled from 'styled-components/native';

export const IconContainer = styled.View`
    width: ${(props) => props.$size}px;
    height: ${(props) => props.$size}px;
    border-radius: ${(props) => props.$size / 2}px;
    background-color: ${(props) => props.$bgColor};
    align-items: center;
    justify-content: center;
`;

export const FallbackLetter = styled.Text`
    font-size: ${(props) => Math.round(props.$size * 0.4)}px;
    font-weight: 600;
    color: ${(props) => props.$color};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
