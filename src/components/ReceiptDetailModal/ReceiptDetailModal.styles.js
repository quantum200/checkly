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

export const BrandHeaderBanner = styled.View`
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
`;

export const BannerBgWrap = styled.View`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
`;

export const BannerContent = styled.View`
    padding: 0px 20px 18px 20px;
`;

export const SheetHandle = styled.View`
    width: 40px;
    height: 4px;
    border-radius: 2px;
    background-color: ${(props) =>
        props.$isLight ? 'rgba(26, 22, 16, 0.26)' : 'rgba(255, 255, 255, 0.44)'};
`;

export const BannerTopRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
`;

export const BannerLabel = styled.Text`
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.2px;
    color: ${(props) =>
        props.$isLight ? 'rgba(26, 22, 16, 0.65)' : 'rgba(255, 255, 255, 0.78)'};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const CloseBtn = styled.Pressable`
    width: 30px;
    height: 30px;
    border-radius: 15px;
    background-color: ${(props) =>
        props.$isLight ? 'rgba(26, 22, 16, 0.12)' : 'rgba(255, 255, 255, 0.2)'};
    align-items: center;
    justify-content: center;
`;

export const BannerMainRow = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 12px;
`;

export const BannerInfo = styled.View`
    flex: 1;
`;

export const BannerMerchant = styled.Text`
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.4px;
    color: ${(props) => props.$ink};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BannerMeta = styled.Text`
    font-size: 12px;
    font-weight: 500;
    margin-top: 2px;
    color: ${(props) =>
        props.$isLight ? 'rgba(26, 22, 16, 0.68)' : 'rgba(255, 255, 255, 0.8)'};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BannerAmount = styled.Text`
    font-size: 21px;
    font-weight: 700;
    letter-spacing: -0.5px;
    font-variant: tabular-nums;
    color: ${(props) => props.$ink};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BodyPad = styled.View`
    padding: 6px 20px 28px 20px;
`;

export const TwoCol = styled.View`
    flex-direction: row;
    gap: 10px;
`;

export const Col = styled.View`
    flex: 1;
`;

export const Label = styled.Text`
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-bottom: 6px;
    margin-top: 12px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const Input = styled.TextInput`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 12px 14px;
    font-size: 15px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ChipsWrap = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;
`;

export const Chip = styled.Pressable`
    padding: 8px 12px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accentSoft : props.theme.colors.surface};
    border-width: 1px;
    border-color: ${(props) =>
        props.$active ? props.theme.colors.accentBorder : 'transparent'};
`;

export const ChipText = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ItemsCard = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 12px 14px;
    gap: 6px;
`;

export const ItemRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    gap: 8px;
`;

export const ItemText = styled.Text`
    flex: 1;
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ItemAmount = styled.Text`
    font-size: 13px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const FooterActions = styled.View`
    flex-direction: row;
    gap: 10px;
    margin-top: 20px;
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
    color: ${(props) =>
        props.$confirm ? '#FFFFFF' : props.theme.colors.danger};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SaveBtn = styled.Pressable`
    flex: 1;
    padding: 13px 18px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accent};
    align-items: center;
    justify-content: center;
`;

export const SaveBtnText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
