import { useState, useMemo, useRef, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { signOutUser, updateAccountCredentials } from '../../features/auth/authThunks';
import { setThemeModeAsync } from '../../features/theme/themeSlice';
import { setLanguageAsync } from '../../features/language/languageSlice';
import {
    updateProfile,
    addMerchantAlias,
    deleteMerchantAlias,
} from '../../features/budget/budgetThunks';
import { getLocalizedCurrencies, getCurrencySymbol } from '../../utils/currency';
import { getLocalizedCategories } from '../../utils/categories';
import { calculateBudgetSummary } from '../../utils/budgetMath';
import { SUPPORTED_LANGUAGES } from '../../utils/i18n';
import { triggerSelectionHaptic, triggerSuccessHaptic } from '../../utils/haptics';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../../components/PopPressable/PopPressable';
import { AccountCard } from '../../components/AccountCard/AccountCard';
import { SegmentedPillSwitch } from '../../components/SegmentedPillSwitch/SegmentedPillSwitch';
import { LivePreviewSand } from '../../components/LivePreviewSand/LivePreviewSand';
import { SandBurst } from '../../components/SandBurst/SandBurst';
import {
    Screen,
    ContentPad,
    ScreenTitle,
    Card,
    CardTitle,
    CardSubtitle,
    AccountInfo,
    ThemeSwitchRow,
    FieldLabel,
    Input,
    LivePreviewBox,
    LivePreviewLabel,
    LivePreviewValue,
    ChipsRow,
    Chip,
    ChipText,
    SaveActionWrap,
    PrimaryButton,
    PrimaryButtonText,
    SecondaryButton,
    SecondaryButtonText,
    AccordionHeader,
    AccordionLeft,
    CountPill,
    CountPillText,
    AliasRow,
    AliasText,
    AliasRemoveBtn,
    TwoCol,
    Col,
} from '../../styles/screens/profile.styles';

export default function ProfileScreen() {
    const dispatch = useDispatch();
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const { user, isDemo } = useSelector((state) => state.auth);
    const { profile, receipts, subscriptions, aliases, selectedMonth } = useSelector(
        (state) => state.budget,
    );
    const themeMode = useSelector((state) => state.theme.mode);

    const [budgetDraft, setBudgetDraft] = useState(null);
    const [fixedDraft, setFixedDraft] = useState(null);
    const [currencyDraft, setCurrencyDraft] = useState(null);
    const [savedHint, setSavedHint] = useState(false);
    const [saveBurstKey, setSaveBurstKey] = useState(0);
    const savedTimerRef = useRef(null);

    const [aliasesOpen, setAliasesOpen] = useState(false);
    const [rawPattern, setRawPattern] = useState('');
    const [normalizedName, setNormalizedName] = useState('');
    const [aliasCategory, setAliasCategory] = useState('groceries');

    useEffect(() => {
        return () => {
            if (savedTimerRef.current) {
                clearTimeout(savedTimerRef.current);
            }
        };
    }, []);

    const monthlyBudget = budgetDraft ?? String(profile.monthly_budget ?? 20000);
    const fixedExpenses = fixedDraft ?? String(profile.fixed_expenses ?? 0);
    const currency = currencyDraft ?? (profile.currency || 'UAH');

    const currencies = useMemo(() => getLocalizedCurrencies(lang), [lang]);
    const categories = useMemo(() => getLocalizedCategories(lang), [lang]);

    const themeOptions = useMemo(
        () => [
            { value: 'light', label: t('profile.themeLight'), icon: 'sun' },
            { value: 'dark', label: t('profile.themeDark'), icon: 'moon' },
        ],
        [t],
    );

    const languageOptions = useMemo(
        () =>
            SUPPORTED_LANGUAGES.map((item) => ({
                value: item.code,
                label: item.label,
            })),
        [],
    );

    const livePreview = useMemo(() => {
        return calculateBudgetSummary({
            profile: {
                ...profile,
                monthly_budget: Number(String(monthlyBudget).replace(',', '.')) || 0,
                fixed_expenses: Number(String(fixedExpenses).replace(',', '.')) || 0,
                currency,
            },
            receipts,
            subscriptions,
            monthKey: selectedMonth,
        });
    }, [profile, monthlyBudget, fixedExpenses, currency, receipts, subscriptions, selectedMonth]);

    const animatedPreviewLimit = useAnimatedNumber(livePreview.safeDailyLimit, 280);
    const previewCurrencySymbol = getCurrencySymbol(currency);
    const previewSignal = `${Math.round(livePreview.safeDailyLimit)}-${currency}`;

    const handleSaveBudget = async () => {
        await dispatch(
            updateProfile({
                monthly_budget: Number(String(monthlyBudget).replace(',', '.')) || 0,
                fixed_expenses: Number(String(fixedExpenses).replace(',', '.')) || 0,
                currency,
            }),
        ).unwrap();
        setBudgetDraft(null);
        setFixedDraft(null);
        setCurrencyDraft(null);
        triggerSuccessHaptic();
        setSaveBurstKey((prev) => prev + 1);
        setSavedHint(true);
        if (savedTimerRef.current) {
            clearTimeout(savedTimerRef.current);
        }
        savedTimerRef.current = setTimeout(() => setSavedHint(false), 2200);
    };

    const handleAddAlias = async () => {
        if (!rawPattern.trim() || !normalizedName.trim()) {
            return;
        }
        await dispatch(
            addMerchantAlias({
                raw_pattern: rawPattern,
                normalized_name: normalizedName,
                default_category: aliasCategory,
            }),
        ).unwrap();
        setRawPattern('');
        setNormalizedName('');
    };

    const handleDeleteAlias = (id) => {
        dispatch(deleteMerchantAlias(id));
    };

    const handleLogout = () => {
        dispatch(signOutUser());
    };

    const handleSaveAccount = async ({
        firstName,
        lastName,
        email,
        currentPassword,
        newPassword,
    }) => {
        const credResult = await dispatch(
            updateAccountCredentials({
                email,
                currentPassword,
                newPassword,
            }),
        ).unwrap();

        await dispatch(
            updateProfile({
                first_name: firstName,
                last_name: lastName,
                ...(isDemo ? { demo_email: credResult.email || email } : {}),
            }),
        ).unwrap();

        return credResult;
    };

    const handleSelectTheme = (nextMode) => {
        dispatch(setThemeModeAsync(nextMode));
    };

    const handleSelectLanguage = (nextLang) => {
        if (nextLang === lang) {
            return;
        }
        dispatch(setLanguageAsync(nextLang));
    };

    const handleSelectCurrency = (nextCode) => {
        if (nextCode === currency) {
            return;
        }
        triggerSelectionHaptic();
        setCurrencyDraft(nextCode);
    };

    return (
        <Screen>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ContentPad>
                    <ScreenTitle>{t('profile.title')}</ScreenTitle>

                    <AccountCard
                        user={user}
                        profile={profile}
                        isDemo={isDemo}
                        onSaveAccount={handleSaveAccount}
                        onLogout={handleLogout}
                    />

                    <Card>
                        <ThemeSwitchRow>
                            <AccountInfo>
                                <CardTitle>{t('profile.appearanceTitle')}</CardTitle>
                                <CardSubtitle>{t('profile.appearanceSubtitle')}</CardSubtitle>
                            </AccountInfo>
                            <SegmentedPillSwitch
                                options={themeOptions}
                                value={themeMode}
                                onChange={handleSelectTheme}
                                burstStyle="theme"
                            />
                        </ThemeSwitchRow>
                    </Card>

                    <Card>
                        <ThemeSwitchRow>
                            <AccountInfo>
                                <CardTitle>{t('profile.languageTitle')}</CardTitle>
                                <CardSubtitle>{t('profile.languageSubtitle')}</CardSubtitle>
                            </AccountInfo>
                            <SegmentedPillSwitch
                                options={languageOptions}
                                value={lang}
                                onChange={handleSelectLanguage}
                                burstStyle="ripple"
                            />
                        </ThemeSwitchRow>
                    </Card>

                    <Card>
                        <CardTitle>{t('profile.budgetTitle')}</CardTitle>
                        <CardSubtitle>{t('profile.budgetSubtitle')}</CardSubtitle>

                        <FieldLabel>{t('profile.monthlyBudgetLabel')}</FieldLabel>
                        <Input
                            value={monthlyBudget}
                            onChangeText={setBudgetDraft}
                            keyboardType="decimal-pad"
                            placeholder="20000"
                            placeholderTextColor={theme.colors.textMuted}
                        />

                        <FieldLabel>{t('profile.fixedExpensesLabel')}</FieldLabel>
                        <Input
                            value={fixedExpenses}
                            onChangeText={setFixedDraft}
                            keyboardType="decimal-pad"
                            placeholder="0"
                            placeholderTextColor={theme.colors.textMuted}
                        />

                        <FieldLabel>{t('profile.currencyLabel')}</FieldLabel>
                        <ChipsRow>
                            {currencies.map((item) => (
                                <Chip
                                    key={item.code}
                                    $active={currency === item.code}
                                    onPress={() => handleSelectCurrency(item.code)}
                                >
                                    <ChipText $active={currency === item.code}>
                                        {item.label}
                                    </ChipText>
                                </Chip>
                            ))}
                        </ChipsRow>

                        <LivePreviewBox>
                            <LivePreviewSand signal={previewSignal} />
                            <LivePreviewLabel>{t('profile.livePreviewLabel')}</LivePreviewLabel>
                            <LivePreviewValue>
                                {`${animatedPreviewLimit} ${previewCurrencySymbol} ${t('common.perDay')}`}
                            </LivePreviewValue>
                        </LivePreviewBox>

                        <SaveActionWrap>
                            <PopPressable scaleTo={1.03} onPress={handleSaveBudget}>
                                <PrimaryButton>
                                    {savedHint && (
                                        <Feather
                                            name="check"
                                            size={15}
                                            color={theme.colors.accentText}
                                        />
                                    )}
                                    <PrimaryButtonText>
                                        {savedHint
                                            ? t('common.saved')
                                            : t('profile.saveSettings')}
                                    </PrimaryButtonText>
                                </PrimaryButton>
                            </PopPressable>
                            <SandBurst triggerKey={saveBurstKey} mode="radial" duration={500} />
                        </SaveActionWrap>
                    </Card>

                    <Card>
                        <AccordionHeader onPress={() => setAliasesOpen((prev) => !prev)}>
                            <AccordionLeft>
                                <CardTitle>{t('profile.aliasesTitle')}</CardTitle>
                                <CountPill>
                                    <CountPillText>{aliases.length}</CountPillText>
                                </CountPill>
                            </AccordionLeft>
                            <Feather
                                name={aliasesOpen ? 'chevron-up' : 'chevron-down'}
                                size={18}
                                color={theme.colors.textMuted}
                            />
                        </AccordionHeader>

                        {aliasesOpen && (
                            <>
                                <CardSubtitle>{t('profile.aliasesSubtitle')}</CardSubtitle>

                                <TwoCol>
                                    <Col>
                                        <FieldLabel>{t('profile.rawPatternLabel')}</FieldLabel>
                                        <Input
                                            value={rawPattern}
                                            onChangeText={setRawPattern}
                                            placeholder="silpo #214"
                                            placeholderTextColor={theme.colors.textMuted}
                                            autoCapitalize="none"
                                        />
                                    </Col>
                                    <Col>
                                        <FieldLabel>{t('profile.normalizedNameLabel')}</FieldLabel>
                                        <Input
                                            value={normalizedName}
                                            onChangeText={setNormalizedName}
                                            placeholder="Сільпо"
                                            placeholderTextColor={theme.colors.textMuted}
                                        />
                                    </Col>
                                </TwoCol>

                                <FieldLabel>{t('profile.defaultCategoryLabel')}</FieldLabel>
                                <ChipsRow>
                                    {categories.map((category) => (
                                        <Chip
                                            key={category.id}
                                            $active={aliasCategory === category.id}
                                            onPress={() => setAliasCategory(category.id)}
                                        >
                                            <ChipText $active={aliasCategory === category.id}>
                                                {category.shortLabel}
                                            </ChipText>
                                        </Chip>
                                    ))}
                                </ChipsRow>

                                <SecondaryButton onPress={handleAddAlias}>
                                    <SecondaryButtonText>
                                        {t('profile.addRule')}
                                    </SecondaryButtonText>
                                </SecondaryButton>

                                {aliases.map((item) => (
                                    <AliasRow key={item.id}>
                                        <AliasText numberOfLines={1}>
                                            {`${item.raw_pattern} → ${item.normalized_name}`}
                                        </AliasText>
                                        <AliasRemoveBtn onPress={() => handleDeleteAlias(item.id)}>
                                            <Feather
                                                name="trash-2"
                                                size={15}
                                                color={theme.colors.danger}
                                            />
                                        </AliasRemoveBtn>
                                    </AliasRow>
                                ))}
                            </>
                        )}
                    </Card>
                </ContentPad>
            </ScrollView>
        </Screen>
    );
}
