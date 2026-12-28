import { useState, useRef, useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { triggerSelectionHaptic, triggerSuccessHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import { SandBurst } from '../SandBurst/SandBurst';
import {
    Card,
    AccountHeaderRow,
    AccountHeaderTrigger,
    AvatarCircle,
    AvatarInitials,
    AccountInfo,
    TitleRow,
    AccountTitle,
    DemoPill,
    DemoPillText,
    AccountSubtitle,
    HeaderActions,
    EditToggleBtn,
    LogoutButton,
    LogoutButtonText,
    FormSection,
    TwoCol,
    Col,
    FieldBlock,
    FieldLabel,
    SectionMiniLabel,
    Input,
    PasswordWrap,
    PasswordInput,
    EyeBtn,
    HintText,
    FeedbackBox,
    FeedbackText,
    SaveActionWrap,
    SaveBtn,
    SaveBtnText,
} from './AccountCard.styles';

const getInitials = (firstName, lastName, fallbackText) => {
    const first = (firstName || '').trim();
    const last = (lastName || '').trim();
    if (first && last) {
        return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
    }
    if (first) {
        return first.slice(0, 2).toUpperCase();
    }
    if (last) {
        return last.slice(0, 2).toUpperCase();
    }
    const cleanFallback = (fallbackText || '').trim();
    return cleanFallback ? cleanFallback.charAt(0).toUpperCase() : '';
};

export const AccountCard = ({
    user,
    profile,
    isDemo,
    onSaveAccount,
    onLogout,
}) => {
    const theme = useTheme();
    const { t } = useTranslation();

    const [expanded, setExpanded] = useState(false);
    const [firstNameDraft, setFirstNameDraft] = useState(null);
    const [lastNameDraft, setLastNameDraft] = useState(null);
    const [emailDraft, setEmailDraft] = useState(null);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [saving, setSaving] = useState(false);
    const [savedHint, setSavedHint] = useState(false);
    const [saveBurstKey, setSaveBurstKey] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const savedTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (savedTimerRef.current) {
                clearTimeout(savedTimerRef.current);
            }
        };
    }, []);

    const effectiveEmail = isDemo
        ? profile?.demo_email || user?.email || 'demo@checkly.app'
        : user?.email || '';

    const storedFirstName = profile?.first_name || '';
    const storedLastName = profile?.last_name || '';
    const fullName = [storedFirstName, storedLastName].filter(Boolean).join(' ');

    const firstName = firstNameDraft ?? storedFirstName;
    const lastName = lastNameDraft ?? storedLastName;
    const email = emailDraft ?? effectiveEmail;

    const initials = getInitials(storedFirstName, storedLastName, isDemo ? '' : effectiveEmail);
    const displayTitle = fullName
        ? fullName
        : isDemo
          ? t('profile.demoTitle')
          : effectiveEmail || t('profile.accountFallback');
    const displaySubtitle = fullName
        ? effectiveEmail || (isDemo ? t('profile.demoSubtitle') : t('profile.syncSubtitle'))
        : isDemo
          ? t('profile.demoSubtitle')
          : t('profile.personalizeHint');

    const handleToggleExpand = () => {
        triggerSelectionHaptic();
        setFeedback(null);
        setExpanded((prev) => !prev);
    };

    const handleSave = async () => {
        if (saving) {
            return;
        }
        setFeedback(null);

        const cleanEmail = email.trim().toLowerCase();
        if (cleanEmail && !cleanEmail.includes('@')) {
            setFeedback({ type: 'error', text: t('profile.invalidEmail') });
            return;
        }

        if (!isDemo && (currentPassword || newPassword)) {
            if (!currentPassword) {
                setFeedback({ type: 'error', text: t('profile.currentPasswordRequired') });
                return;
            }
            if (newPassword.length < 6) {
                setFeedback({ type: 'error', text: t('profile.newPasswordTooShort') });
                return;
            }
            if (newPassword === currentPassword) {
                setFeedback({ type: 'error', text: t('profile.samePasswordError') });
                return;
            }
        }

        setSaving(true);
        try {
            const result = await onSaveAccount({
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: cleanEmail,
                currentPassword,
                newPassword,
            });

            setFirstNameDraft(null);
            setLastNameDraft(null);
            setEmailDraft(null);
            setCurrentPassword('');
            setNewPassword('');
            triggerSuccessHaptic();
            setSaveBurstKey((prev) => prev + 1);
            setSavedHint(true);

            if (result?.emailConfirmationSent) {
                setFeedback({ type: 'notice', text: t('profile.emailConfirmNotice') });
            }

            if (savedTimerRef.current) {
                clearTimeout(savedTimerRef.current);
            }
            savedTimerRef.current = setTimeout(() => setSavedHint(false), 2200);
        } catch (err) {
            const message = typeof err === 'string' ? err : err?.message;
            setFeedback({
                type: 'error',
                text: message || t('profile.updateAccountFailed'),
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <Card>
            <AccountHeaderRow>
                <AccountHeaderTrigger
                    onPress={handleToggleExpand}
                    accessibilityLabel={t('profile.personalizeA11y')}
                >
                    <AvatarCircle>
                        {initials ? (
                            <AvatarInitials>{initials}</AvatarInitials>
                        ) : (
                            <Feather name="user" size={18} color={theme.colors.accent} />
                        )}
                    </AvatarCircle>

                    <AccountInfo>
                        <TitleRow>
                            <AccountTitle numberOfLines={1}>{displayTitle}</AccountTitle>
                            {isDemo && Boolean(fullName) && (
                                <DemoPill>
                                    <DemoPillText>{t('profile.demoBadge')}</DemoPillText>
                                </DemoPill>
                            )}
                        </TitleRow>
                        <AccountSubtitle numberOfLines={1}>{displaySubtitle}</AccountSubtitle>
                    </AccountInfo>
                </AccountHeaderTrigger>

                <HeaderActions>
                    <EditToggleBtn
                        $active={expanded}
                        onPress={handleToggleExpand}
                        accessibilityLabel={t('profile.personalizeA11y')}
                    >
                        <Feather
                            name={expanded ? 'chevron-up' : 'edit-2'}
                            size={14}
                            color={
                                expanded
                                    ? theme.colors.accent
                                    : theme.colors.textSecondary
                            }
                        />
                    </EditToggleBtn>

                    <LogoutButton onPress={onLogout}>
                        <LogoutButtonText>{t('profile.logout')}</LogoutButtonText>
                    </LogoutButton>
                </HeaderActions>
            </AccountHeaderRow>

            {expanded && (
                <FormSection>
                    <TwoCol>
                        <Col>
                            <FieldLabel>{t('profile.firstNameLabel')}</FieldLabel>
                            <Input
                                value={firstName}
                                onChangeText={setFirstNameDraft}
                                placeholder={t('profile.firstNamePlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                                autoCapitalize="words"
                            />
                        </Col>
                        <Col>
                            <FieldLabel>{t('profile.lastNameLabel')}</FieldLabel>
                            <Input
                                value={lastName}
                                onChangeText={setLastNameDraft}
                                placeholder={t('profile.lastNamePlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                                autoCapitalize="words"
                            />
                        </Col>
                    </TwoCol>

                    <FieldBlock>
                        <FieldLabel>{t('profile.emailLabel')}</FieldLabel>
                        <Input
                            value={email}
                            onChangeText={setEmailDraft}
                            placeholder={t('profile.emailPlaceholder')}
                            placeholderTextColor={theme.colors.textMuted}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                    </FieldBlock>

                    <SectionMiniLabel>{t('profile.passwordSectionLabel')}</SectionMiniLabel>

                    <FieldBlock>
                        <FieldLabel>{t('profile.currentPasswordLabel')}</FieldLabel>
                        <PasswordWrap $disabled={isDemo}>
                            <PasswordInput
                                value={currentPassword}
                                onChangeText={setCurrentPassword}
                                placeholder={t('profile.currentPasswordPlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                                secureTextEntry={!showCurrentPassword}
                                editable={!isDemo}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                            <EyeBtn
                                onPress={() => setShowCurrentPassword((prev) => !prev)}
                                accessibilityLabel={
                                    showCurrentPassword
                                        ? t('welcome.hidePassword')
                                        : t('welcome.showPassword')
                                }
                            >
                                <Feather
                                    name={showCurrentPassword ? 'eye-off' : 'eye'}
                                    size={15}
                                    color={theme.colors.textMuted}
                                />
                            </EyeBtn>
                        </PasswordWrap>
                    </FieldBlock>

                    <FieldBlock>
                        <FieldLabel>{t('profile.newPasswordLabel')}</FieldLabel>
                        <PasswordWrap $disabled={isDemo}>
                            <PasswordInput
                                value={newPassword}
                                onChangeText={setNewPassword}
                                placeholder={t('profile.newPasswordPlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                                secureTextEntry={!showNewPassword}
                                editable={!isDemo}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                            <EyeBtn
                                onPress={() => setShowNewPassword((prev) => !prev)}
                                accessibilityLabel={
                                    showNewPassword
                                        ? t('welcome.hidePassword')
                                        : t('welcome.showPassword')
                                }
                            >
                                <Feather
                                    name={showNewPassword ? 'eye-off' : 'eye'}
                                    size={15}
                                    color={theme.colors.textMuted}
                                />
                            </EyeBtn>
                        </PasswordWrap>
                    </FieldBlock>

                    {isDemo && <HintText>{t('profile.demoPasswordHint')}</HintText>}

                    {feedback && (
                        <FeedbackBox $type={feedback.type}>
                            <FeedbackText $type={feedback.type}>{feedback.text}</FeedbackText>
                        </FeedbackBox>
                    )}

                    <SaveActionWrap>
                        <PopPressable scaleTo={1.03} onPress={handleSave} disabled={saving}>
                            <SaveBtn $disabled={saving}>
                                {savedHint && !saving && (
                                    <Feather
                                        name="check"
                                        size={15}
                                        color={theme.colors.accentText}
                                    />
                                )}
                                <SaveBtnText>
                                    {saving
                                        ? t('common.saving')
                                        : savedHint
                                          ? t('profile.accountSaved')
                                          : t('profile.saveAccount')}
                                </SaveBtnText>
                            </SaveBtn>
                        </PopPressable>
                        <SandBurst triggerKey={saveBurstKey} mode="radial" duration={500} />
                    </SaveActionWrap>
                </FormSection>
            )}
        </Card>
    );
};
