import { useState, useMemo } from 'react';
import { ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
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
import { formatMoney } from '../../utils/currency';
import { getLocalizedCategories } from '../../utils/categories';
import { calculateBudgetSummary } from '../../utils/budgetMath';
import { SUPPORTED_LANGUAGES } from '../../utils/i18n';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../../components/PopPressable/PopPressable';
import { AccountCard } from '../../components/AccountCard/AccountCard';
import { SegmentedPillSwitch } from '../../components/SegmentedPillSwitch/SegmentedPillSwitch';
import {
    Screen,
    ContentPad,
    ScreenTitle,
    Card,
    CardTitle,
    CardSubtitle,
    AccountInfo,
    ThemeSwitchRow,
    BudgetEntryRow,
    BudgetEntryRight,
    BudgetLimitPill,
    BudgetLimitPillText,
    FieldLabel,
    Input,
    ChipsRow,
    Chip,
    ChipText,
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
    const router = useRouter();
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const { user } = useSelector((state) => state.auth);
    const { profile, receipts, subscriptions, aliases, incomes, selectedMonth } = useSelector(
        (state) => state.budget,
    );
    const themeMode = useSelector((state) => state.theme.mode);

    const [aliasesOpen, setAliasesOpen] = useState(false);
    const [rawPattern, setRawPattern] = useState('');
    const [normalizedName, setNormalizedName] = useState('');
    const [aliasCategory, setAliasCategory] = useState('groceries');

    const baseCurrency = profile.currency || 'UAH';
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

    const summary = useMemo(() => {
        return calculateBudgetSummary({
            profile,
            receipts,
            subscriptions,
            incomes,
            monthKey: selectedMonth,
        });
    }, [profile, receipts, subscriptions, incomes, selectedMonth]);

    const budgetSummarySubtitle =
        summary.incomesTotal > 0
            ? t('budgetScreen.profileSubtitleWithIncome', {
                  available: formatMoney(summary.spendableBudget, baseCurrency),
                  income: formatMoney(summary.incomesTotal, baseCurrency),
              })
            : t('budgetScreen.profileSubtitleBasic', {
                  available: formatMoney(summary.spendableBudget, baseCurrency),
              });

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

    return (
        <Screen>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ContentPad>
                    <ScreenTitle>{t('profile.title')}</ScreenTitle>

                    <AccountCard
                        user={user}
                        profile={profile}
                        onSaveAccount={handleSaveAccount}
                        onLogout={handleLogout}
                    />

                    <PopPressable
                        scaleTo={1.02}
                        haptic
                        onPress={() => router.push('/budget')}
                    >
                        <Card>
                            <BudgetEntryRow>
                                <AccountInfo>
                                    <CardTitle>{t('budgetScreen.title')}</CardTitle>
                                    <CardSubtitle numberOfLines={1}>
                                        {budgetSummarySubtitle}
                                    </CardSubtitle>
                                </AccountInfo>
                                <BudgetEntryRight>
                                    <BudgetLimitPill>
                                        <BudgetLimitPillText>
                                            {`${formatMoney(
                                                summary.safeDailyLimit,
                                                baseCurrency,
                                            )} ${t('common.perDay')}`}
                                        </BudgetLimitPillText>
                                    </BudgetLimitPill>
                                    <Feather
                                        name="chevron-right"
                                        size={18}
                                        color={theme.colors.textMuted}
                                    />
                                </BudgetEntryRight>
                            </BudgetEntryRow>
                        </Card>
                    </PopPressable>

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
