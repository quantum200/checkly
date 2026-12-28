import styled from 'styled-components/native';

export const ModalBackdrop = styled.View`
    flex: 1;
    justify-content: flex-end;
    align-items: center;
`;

export const BackdropDismiss = styled.Pressable`
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
`;

export const SheetHandle = styled.View`
    width: 40px;
    height: 4px;
    border-radius: 2px;
    background-color: ${(props) => props.theme.colors.handleBg};
`;

export const SheetHeader = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    gap: 8px;
`;

export const SheetTitle = styled.Text`
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const CloseButton = styled.Pressable`
    width: 32px;
    height: 32px;
    border-radius: 16px;
    background-color: ${(props) => props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;
