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

export const FormGroup = styled.View`
    margin-bottom: 12px;
`;

export const FieldLabel = styled.Text`
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-bottom: 6px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SpacedFieldLabel = styled(FieldLabel)`
    margin-top: 12px;
`;

export const TextField = styled.TextInput`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 12px 14px;
    font-size: 15px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const TwoColRow = styled.View`
    flex-direction: row;
    gap: 10px;
`;

export const ColHalf = styled.View`
    flex: 1;
`;

export const ChipsRow = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;
`;

export const ChipButton = styled.Pressable`
    padding: 8px 12px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accentSoft : props.theme.colors.surface};
    border-width: 1px;
    border-color: ${(props) =>
        props.$active ? props.theme.colors.accentBorder : 'transparent'};
`;

export const ChipLabel = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ErrorBox = styled.View`
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.dangerBg};
    margin-bottom: 12px;
`;

export const ErrorText = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.danger};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DeleteBtn = styled.Pressable`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 13px 16px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$confirm ? props.theme.colors.danger : props.theme.colors.dangerBg};
`;

export const DeleteBtnText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => (props.$confirm ? '#FFFFFF' : props.theme.colors.danger)};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const PrimaryActionBtn = styled.Pressable`
    flex: 1;
    background-color: ${(props) =>
        props.$disabled ? props.theme.colors.accentDisabled : props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 14px;
    align-items: center;
    justify-content: center;
`;

export const PrimaryActionText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
