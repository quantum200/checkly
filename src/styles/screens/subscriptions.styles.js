import styled from 'styled-components/native';

export const Screen = styled.View`
    flex: 1;
    background-color: ${(props) => props.theme.colors.bg};
`;

export const ContentPad = styled.View`
    padding: 14px 18px 32px 18px;
    gap: 16px;
`;

export const HeaderRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

export const ScreenTitle = styled.Text`
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.5px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AddPill = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 8px 14px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accent};
`;

export const AddPillText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SummaryCard = styled.View`
    padding-top: 4px;
    padding-bottom: 16px;
    border-bottom-width: 1px;
    border-bottom-color: ${(props) => props.theme.colors.divider};
    gap: 6px;
    overflow: visible;
`;

export const SummaryLabel = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const HeroFlowArea = styled.View`
    position: relative;
    margin-left: -18px;
    margin-right: -18px;
    padding-left: 18px;
    padding-right: 18px;
    padding-top: 14px;
    padding-bottom: 14px;
    justify-content: center;
    min-height: 76px;
`;

export const HeroAmountRow = styled.View`
    z-index: 2;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
`;

export const AmountGroup = styled.View`
    flex-direction: row;
    align-items: baseline;
    gap: 5px;
`;

export const TotalMonthly = styled.Text`
    font-size: 38px;
    font-weight: 600;
    letter-spacing: -1.3px;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const TotalCurrency = styled.Text`
    font-size: 23px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ActivePill = styled.View`
    padding: 4px 10px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
`;

export const ActivePillText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BottomMetaRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    padding-top: 6px;
    gap: 12px;
`;

export const MetaCol = styled.View`
    flex: ${(props) => (props.$wide ? 1.55 : 0.85)};
`;

export const MetaLabel = styled.Text`
    font-size: 11px;
    color: ${(props) => props.theme.colors.textMuted};
    margin-bottom: 3px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MetaValue = styled.Text`
    font-size: 13px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const NoteBanner = styled.View`
    flex-direction: row;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.surface};
`;

export const NoteBannerText = styled.Text`
    flex: 1;
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    line-height: 17px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const NoteCloseBtn = styled.Pressable`
    padding: 2px;
`;

export const ListStack = styled.View`
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
    overflow: visible;
`;

export const SectionLabel = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptyCard = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 26px 18px;
    align-items: center;
    gap: 6px;
`;

export const EmptyText = styled.Text`
    font-size: 14px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    line-height: 20px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
