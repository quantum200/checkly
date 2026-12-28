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
    margin-bottom: 16px;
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

export const QuickLineWrap = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 5px 5px 5px 14px;
    gap: 8px;
    margin-bottom: 12px;
`;

export const QuickLineInput = styled.TextInput`
    flex: 1;
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
    padding-top: 6px;
    padding-bottom: 6px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const QuickLineSendBtn = styled.Pressable`
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.surfaceSubtle};
    align-items: center;
    justify-content: center;
`;

export const UploadZone = styled.Pressable`
    background-color: ${(props) => props.theme.colors.accentSoft};
    border-width: 1.5px;
    border-style: dashed;
    border-color: ${(props) => props.theme.colors.accentBorder};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 26px 18px;
    align-items: center;
    justify-content: center;
    gap: 8px;
`;

export const UploadIconCircle = styled.View`
    width: 48px;
    height: 48px;
    border-radius: 24px;
    background-color: ${(props) => props.theme.colors.bg};
    align-items: center;
    justify-content: center;
`;

export const UploadTitle = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const UploadSubtitle = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    line-height: 18px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SecondaryActionRow = styled.View`
    flex-direction: row;
    gap: 8px;
    margin-top: 12px;
`;

export const SecondaryBtn = styled.Pressable`
    flex: 1;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 12px 14px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: transparent;
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.borderStrong};
`;

export const SecondaryBtnText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SampleSection = styled.View`
    margin-top: 18px;
    gap: 8px;
`;

export const SampleTitle = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textMuted};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SampleButton = styled.Pressable`
    padding: 12px 14px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.surface};
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

export const SampleText = styled.Text`
    font-size: 13px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const LoadingBox = styled.View`
    padding: 40px 16px;
    align-items: center;
    gap: 14px;
`;

export const LoadingText = styled.Text`
    font-size: 14px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const QueueBadge = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    margin-bottom: 10px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const InsightBanner = styled.View`
    padding: 13px 14px;
    border-radius: ${(props) => props.theme.radii.lg}px;
    background-color: ${(props) =>
        props.$isNew ? props.theme.colors.positiveBg : props.theme.colors.accentSoft};
    margin-bottom: 14px;
    gap: 4px;
`;

export const InsightTitle = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) =>
        props.$isNew ? props.theme.colors.positive : props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const InsightBody = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.text};
    line-height: 17px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DuplicateBanner = styled.View`
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.warningBg};
    margin-bottom: 12px;
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

export const DuplicateText = styled.Text`
    flex: 1;
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.warning};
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

export const ItemsBox = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 12px 14px;
    margin-bottom: 12px;
    gap: 6px;
`;

export const ItemLine = styled.View`
    flex-direction: row;
    justify-content: space-between;
    gap: 8px;
`;

export const ItemName = styled.Text`
    flex: 1;
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ItemPrice = styled.Text`
    font-size: 12px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const PrimaryActionBtn = styled.Pressable`
    background-color: ${(props) =>
        props.$disabled ? props.theme.colors.accentDisabled : props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 14px;
    align-items: center;
    justify-content: center;
    margin-top: 8px;
`;

export const PrimaryActionText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
