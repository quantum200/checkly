import { OuterBackdrop, PhoneFrame } from './AppShell.styles';

export const AppShell = ({ children }) => {
    return (
        <OuterBackdrop>
            <PhoneFrame>{children}</PhoneFrame>
        </OuterBackdrop>
    );
};
