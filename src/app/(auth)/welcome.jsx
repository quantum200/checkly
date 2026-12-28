import { useState, useMemo, useRef, useEffect } from 'react';
import { Animated, Easing, KeyboardAvoidingView, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import {
    signInWithEmail,
    signUpWithEmail,
    enterDemoMode,
} from '../../features/auth/authThunks';
import { clearAuthFeedback } from '../../features/auth/authSlice';
import { setLanguageAsync } from '../../features/language/languageSlice';
import { SUPPORTED_LANGUAGES } from '../../utils/i18n';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { ChecklyLogo } from '../../components/ChecklyLogo/ChecklyLogo';
import { WelcomeSandDune } from '../../components/WelcomeSandDune/WelcomeSandDune';
import { SegmentedPillSwitch } from '../../components/SegmentedPillSwitch/SegmentedPillSwitch';
import { PopPressable } from '../../components/PopPressable/PopPressable';
import { ThemeToggleButton } from '../../components/ThemeToggleButton/ThemeToggleButton';
import {
    ScreenContainer,
    TopBar,
    TopLeftGroup,
    LangTogglePill,
    LangOptionBtn,
    LangOptionText,
    DemoChip,
    DemoChipText,
    CenterContent,
    BrandBlock,
    BrandName,
    AuthCard,
    ModeSwitchWrap,
    FieldInput,
    PasswordWrap,
    PasswordInput,
    EyeButton,
    FeedbackBox,
    FeedbackText,
    SubmitButton,
    SubmitButtonText,
} from '../../styles/screens/welcome.styles';

const WARP_DELAY_MS = 270;

export default function WelcomeScreen() {
    const dispatch = useDispatch();
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const { loading, error, notice } = useSelector((state) => state.auth);

    const [mode, setMode] = useState('login');
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [warping, setWarping] = useState(false);
    const [contentWarp] = useState(() => new Animated.Value(0));
    const warpTimerRef = useRef(null);

    const useNativeDriver = Platform.OS !== 'web';
    const isRegister = mode === 'register';
    const isFormValid = email.trim().includes('@') && password.length >= 6;

    const modeOptions = useMemo(
        () => [
            { value: 'login', label: t('welcome.loginTab') },
            { value: 'register', label: t('welcome.registerTab') },
        ],
        [t],
    );

    useEffect(() => {
        return () => {
            if (warpTimerRef.current) {
                clearTimeout(warpTimerRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const anim = warping
            ? Animated.timing(contentWarp, {
                  toValue: 1,
                  duration: 280,
                  easing: Easing.in(Easing.cubic),
                  useNativeDriver,
              })
            : Animated.spring(contentWarp, {
                  toValue: 0,
                  tension: 200,
                  friction: 22,
                  useNativeDriver,
              });

        anim.start();
        return () => anim.stop();
    }, [warping, contentWarp, useNativeDriver]);

    const handleSwitchMode = (nextMode) => {
        setMode(nextMode);
        dispatch(clearAuthFeedback());
    };

    const handleSelectLanguage = (code) => {
        triggerSelectionHaptic();
        dispatch(setLanguageAsync(code));
    };

    const handleSubmit = () => {
        if (!isFormValid || loading || warping) {
            return;
        }
        triggerSelectionHaptic();
        setWarping(true);

        if (warpTimerRef.current) {
            clearTimeout(warpTimerRef.current);
        }

        warpTimerRef.current = setTimeout(async () => {
            try {
                if (isRegister) {
                    const result = await dispatch(
                        signUpWithEmail({ email, password, displayName }),
                    ).unwrap();
                    if (result?.needsEmailConfirmation) {
                        setWarping(false);
                    }
                    return;
                }
                await dispatch(signInWithEmail({ email, password })).unwrap();
            } catch {
                setWarping(false);
            }
        }, WARP_DELAY_MS);
    };

    const handleEnterDemo = () => {
        if (warping) {
            return;
        }
        triggerSelectionHaptic();
        setWarping(true);

        if (warpTimerRef.current) {
            clearTimeout(warpTimerRef.current);
        }

        warpTimerRef.current = setTimeout(() => {
            dispatch(enterDemoMode());
        }, WARP_DELAY_MS);
    };

    const contentOpacity = contentWarp.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0.14],
    });
    const contentTranslateX = contentWarp.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 26],
    });
    const contentScale = contentWarp.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0.97],
    });

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScreenContainer>
                <WelcomeSandDune warping={warping} />

                <TopBar>
                    <TopLeftGroup>
                        <ThemeToggleButton />
                        <LangTogglePill>
                            {SUPPORTED_LANGUAGES.map((item) => (
                                <LangOptionBtn
                                    key={item.code}
                                    $active={lang === item.code}
                                    onPress={() => handleSelectLanguage(item.code)}
                                >
                                    <LangOptionText $active={lang === item.code}>
                                        {item.shortLabel}
                                    </LangOptionText>
                                </LangOptionBtn>
                            ))}
                        </LangTogglePill>
                    </TopLeftGroup>
                    <PopPressable
                        scaleTo={1.05}
                        onPress={handleEnterDemo}
                        disabled={warping}
                        accessibilityLabel={t('welcome.enterDemoLabel')}
                    >
                        <DemoChip>
                            <Feather name="zap" size={12} color={theme.colors.accent} />
                            <DemoChipText>{t('common.demo')}</DemoChipText>
                        </DemoChip>
                    </PopPressable>
                </TopBar>

                <CenterContent>
                    <Animated.View
                        style={{
                            opacity: contentOpacity,
                            transform: [
                                { translateX: contentTranslateX },
                                { scale: contentScale },
                            ],
                        }}
                    >
                        <BrandBlock>
                            <ChecklyLogo size={64} />
                            <BrandName>Checkly</BrandName>
                        </BrandBlock>

                        <AuthCard>
                            <ModeSwitchWrap>
                                <SegmentedPillSwitch
                                    options={modeOptions}
                                    value={mode}
                                    onChange={handleSwitchMode}
                                    fullWidth
                                    variant="surface"
                                    burstStyle="ripple"
                                />
                            </ModeSwitchWrap>

                            {isRegister && (
                                <FieldInput
                                    value={displayName}
                                    onChangeText={setDisplayName}
                                    placeholder={t('welcome.namePlaceholder')}
                                    placeholderTextColor={theme.colors.textMuted}
                                    autoCapitalize="words"
                                />
                            )}

                            <FieldInput
                                value={email}
                                onChangeText={setEmail}
                                placeholder={t('welcome.emailPlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />

                            <PasswordWrap>
                                <PasswordInput
                                    value={password}
                                    onChangeText={setPassword}
                                    placeholder={t('welcome.passwordPlaceholder')}
                                    placeholderTextColor={theme.colors.textMuted}
                                    secureTextEntry={!showPassword}
                                    onSubmitEditing={handleSubmit}
                                />
                                <EyeButton
                                    onPress={() => setShowPassword((prev) => !prev)}
                                    accessibilityLabel={
                                        showPassword
                                            ? t('welcome.hidePassword')
                                            : t('welcome.showPassword')
                                    }
                                >
                                    <Feather
                                        name={showPassword ? 'eye-off' : 'eye'}
                                        size={17}
                                        color={theme.colors.textMuted}
                                    />
                                </EyeButton>
                            </PasswordWrap>

                            {Boolean(error) && (
                                <FeedbackBox $type="error">
                                    <FeedbackText $type="error">{error}</FeedbackText>
                                </FeedbackBox>
                            )}

                            {Boolean(notice) && (
                                <FeedbackBox $type="notice">
                                    <FeedbackText $type="notice">{notice}</FeedbackText>
                                </FeedbackBox>
                            )}

                            <PopPressable
                                scaleTo={1.03}
                                onPress={handleSubmit}
                                disabled={!isFormValid || loading || warping}
                            >
                                <SubmitButton $disabled={!isFormValid || loading || warping}>
                                    <SubmitButtonText>
                                        {loading || warping
                                            ? t('welcome.wait')
                                            : isRegister
                                              ? t('welcome.createAccount')
                                              : t('welcome.continue')}
                                    </SubmitButtonText>
                                </SubmitButton>
                            </PopPressable>
                        </AuthCard>
                    </Animated.View>
                </CenterContent>
            </ScreenContainer>
        </KeyboardAvoidingView>
    );
}
