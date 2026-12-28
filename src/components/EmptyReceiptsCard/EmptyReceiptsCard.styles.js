import styled from 'styled-components/native';

export const EmptyCardWrap = styled.View`
    background-color: ${(props) => props.theme.colors.heroBg};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.heroBorder};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 28px 20px;
    align-items: center;
    gap: 10px;
`;

export const IllustrationCircle = styled.View`
    width: 60px;
    height: 60px;
    border-radius: 30px;
    background-color: ${(props) => props.theme.colors.accentSoft};
    align-items: center;
    justify-content: center;
    margin-bottom: 4px;
`;

export const EmptyTitle = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    text-align: center;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptySubtitle = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    line-height: 18px;
    max-width: 260px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ActionBtn = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 6px;
    padding: 11px 18px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accent};
`;

export const ActionBtnText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;
