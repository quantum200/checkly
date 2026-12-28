import styled from 'styled-components/native';

export const CardContainer = styled.View`
    background-color: ${(props) => props.theme.colors.heroBg};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.heroBorder};
    border-radius: 22px;
    padding: 16px;
`;

export const TopRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
`;

export const CardLabel = styled.Text`
    font-size: 13px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const StatusBadge = styled.View`
    padding: 4px 10px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => {
        if (props.$status === 'over') {
            return props.theme.colors.dangerBg;
        }
        if (props.$status === 'warning') {
            return props.theme.colors.warningBg;
        }
        return props.theme.colors.accentSoft;
    }};
`;

export const StatusBadgeText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => {
        if (props.$status === 'over') {
            return props.theme.colors.danger;
        }
        if (props.$status === 'warning') {
            return props.theme.colors.warning;
        }
        return props.theme.colors.accent;
    }};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const HeroAmountWrap = styled.View`
    position: relative;
    overflow: hidden;
    min-height: 54px;
    justify-content: center;
`;

export const AmountRow = styled.View`
    flex-direction: row;
    align-items: baseline;
    gap: 5px;
    z-index: 2;
`;

export const DailyAmount = styled.Text`
    font-size: 40px;
    font-weight: 600;
    letter-spacing: -1.4px;
    font-variant: tabular-nums;
    color: ${(props) =>
        props.$isOver ? props.theme.colors.danger : props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DailyCurrency = styled.Text`
    font-size: 25px;
    font-weight: 500;
    color: ${(props) =>
        props.$isOver ? props.theme.colors.danger : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SubNoteRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;
    margin-bottom: 8px;
    gap: 8px;
`;

export const SubNote = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textMuted};
    flex: 1;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ProgressPercentText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ProgressOuter = styled.View`
    position: relative;
    height: 14px;
    justify-content: center;
    margin-bottom: 10px;
`;

export const ProgressTrack = styled.View`
    height: 6px;
    border-radius: 3px;
    background-color: ${(props) => props.theme.colors.surfaceSubtle};
    overflow: hidden;
`;

export const ProgressFill = styled.View`
    height: 100%;
    border-radius: 3px;
    width: ${(props) => `${Math.round(props.$ratio * 100)}%`};
    background-color: ${(props) => {
        if (props.$status === 'over') {
            return props.theme.colors.danger;
        }
        if (props.$status === 'warning') {
            return props.theme.colors.warning;
        }
        return props.theme.colors.accent;
    }};
`;

export const PaceMarker = styled.View`
    position: absolute;
    top: 1px;
    width: 2px;
    height: 12px;
    border-radius: 1px;
    background-color: ${(props) => props.theme.colors.textSecondary};
    left: ${(props) => `${Math.min(98, Math.max(2, Math.round(props.$ratio * 100)))}%`};
`;

export const TodayRow = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 6px;
    margin-bottom: 12px;
`;

export const TodayDot = styled.View`
    width: 6px;
    height: 6px;
    border-radius: 3px;
    background-color: ${(props) => props.theme.colors.accent};
`;

export const TodayText = styled.Text`
    font-size: 12px;
    font-weight: 500;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MetricsRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    gap: 8px;
`;

export const MetricTile = styled.View`
    padding: 9px 10px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.surfaceElevated};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.border};
`;

export const MetricLabelRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 3px;
`;

export const MetricLabel = styled.Text`
    font-size: 11px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textMuted};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MetricValue = styled.Text`
    font-size: 14px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
