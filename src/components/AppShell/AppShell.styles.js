import styled from 'styled-components/native';
import { Platform } from 'react-native';

export const OuterBackdrop = styled.View`
    flex: 1;
    background-color: ${(props) =>
        Platform.OS === 'web' ? props.theme.colors.backdrop : props.theme.colors.bg};
    align-items: center;
`;

export const PhoneFrame = styled.View`
    flex: 1;
    width: 100%;
    max-width: 440px;
    background-color: ${(props) => props.theme.colors.bg};
    ${(props) =>
        Platform.OS === 'web'
            ? `
        border-left-width: 1px;
        border-right-width: 1px;
        border-color: ${props.theme.colors.divider};
    `
            : ''}
`;
