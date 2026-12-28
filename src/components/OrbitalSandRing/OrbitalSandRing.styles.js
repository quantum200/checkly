import styled from 'styled-components/native';

export const RingWrap = styled.View`
    width: ${(props) => props.$size}px;
    height: ${(props) => props.$size}px;
    align-items: center;
    justify-content: center;
`;

export const RingLayer = styled.View`
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
    align-items: center;
    justify-content: center;
`;
