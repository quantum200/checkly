import styled from 'styled-components/native';

export const RankingList = styled.View``;

export const MerchantCard = styled.Pressable`
    position: relative;
    overflow: hidden;
    padding: ${(props) => (props.$isTop ? '14px 12px 16px 12px' : '14px 0px 16px 0px')};
    border-bottom-width: 1px;
    border-bottom-color: ${(props) => props.theme.colors.divider};
    border-radius: ${(props) => (props.$isTop ? props.theme.radii.lg : 0)}px;
    background-color: ${(props) =>
        props.$isTop ? props.theme.colors.accentSoft : 'transparent'};
    margin-bottom: ${(props) => (props.$isTop ? '6px' : '0px')};
    gap: 10px;
`;

export const TopLine = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

export const LeftGroup = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 10px;
    flex: 1;
`;

export const RankTag = styled.View`
    min-width: 24px;
    height: 22px;
    padding-left: 5px;
    padding-right: 5px;
    border-radius: 11px;
    background-color: ${(props) =>
        props.$isTop ? props.theme.colors.accent : props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;

export const RankNumber = styled.Text`
    font-size: 11px;
    font-weight: 700;
    font-variant: tabular-nums;
    color: ${(props) =>
        props.$isTop ? props.theme.colors.accentText : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const NameBlock = styled.View`
    flex: 1;
`;

export const MerchantNameText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const VisitMeta = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const RightWrap = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

export const TotalBlock = styled.View`
    align-items: flex-end;
`;

export const TotalText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DiffText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    margin-top: 2px;
    color: ${(props) =>
        props.$isUp ? props.theme.colors.warning : props.theme.colors.positive};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ShareRow = styled.View`
    z-index: 1;
    flex-direction: row;
    align-items: center;
    gap: 10px;
`;

export const ShareTrack = styled.View`
    flex: 1;
    height: 5px;
    border-radius: 3px;
    background-color: ${(props) =>
        props.$isTop ? props.theme.colors.bg : props.theme.colors.surface};
    overflow: hidden;
`;

export const SharePercent = styled.Text`
    font-size: 11px;
    font-weight: 600;
    font-variant: tabular-nums;
    min-width: 32px;
    text-align: right;
    color: ${(props) =>
        props.$isTop ? props.theme.colors.accent : props.theme.colors.textMuted};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ExpandedVisits = styled.View`
    z-index: 1;
    margin-top: 4px;
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) =>
        props.$isTop ? props.theme.colors.bg : props.theme.colors.surface};
    gap: 8px;
`;

export const VisitRow = styled.Pressable`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding-top: 2px;
    padding-bottom: 2px;
`;

export const VisitDate = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const VisitAmount = styled.Text`
    font-size: 13px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptyBox = styled.View`
    padding: 40px 16px;
    align-items: center;
`;

export const EmptyText = styled.Text`
    font-size: 14px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
