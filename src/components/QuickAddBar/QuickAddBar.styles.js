import styled from 'styled-components/native';

export const ComposerWrap = styled.View`
    padding: 10px 16px 12px 16px;
    background-color: ${(props) => props.theme.colors.bg};
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
`;

export const ComposerPill = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: ${(props) => props.theme.colors.surfaceElevated};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 6px;
    gap: 10px;
`;

export const LeftIconBadge = styled.View`
    width: 38px;
    height: 38px;
    border-radius: 19px;
    background-color: ${(props) => props.theme.colors.accentSoft};
    align-items: center;
    justify-content: center;
`;

export const TriggerLabel = styled.Text`
    flex: 1;
    font-size: 14px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const RightActionBadge = styled.View`
    width: 38px;
    height: 38px;
    border-radius: 19px;
    background-color: ${(props) => props.theme.colors.accent};
    align-items: center;
    justify-content: center;
`;
