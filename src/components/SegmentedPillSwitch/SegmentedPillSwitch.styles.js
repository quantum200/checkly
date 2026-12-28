import styled from 'styled-components/native';

export const Track = styled.View`
    position: relative;
    flex-direction: row;
    width: ${(props) => (props.$fullWidth ? '100%' : 'auto')};
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 3px;
    overflow: visible;
`;

export const OptionBtn = styled.Pressable`
    position: relative;
    z-index: 1;
    ${(props) => (props.$fullWidth ? 'flex: 1;' : '')}
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: ${(props) => (props.$fullWidth ? '9px 12px' : '8px 13px')};
    border-radius: ${(props) => props.theme.radii.pill}px;
    overflow: visible;
`;

export const OptionText = styled.Text`
    font-size: ${(props) => (props.$fullWidth ? '13px' : '12px')};
    font-weight: 600;
    color: ${(props) =>
        props.$active
            ? props.$variant === 'surface'
                ? props.theme.colors.text
                : props.theme.colors.accentText
            : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
