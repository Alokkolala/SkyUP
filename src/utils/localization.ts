/**
 * Shared localization utility functions
 * Used across pages for translating categories, stages, and roles
 */

type TranslateFunction = (key: string) => string;

/**
 * Get localized category name
 * @param category - The category string to localize
 * @param t - Translation function from useLanguage hook
 * @returns Localized category string, or original if no translation found
 */
export const getLocalizedCategory = (category: string, t: TranslateFunction): string => {
    const key = `category.${category.toLowerCase()}`;
    const localized = t(key);
    return localized === key ? category : localized;
};

/**
 * Get localized stage name
 * @param stage - The stage string to localize (e.g., "Series A", "Seed")
 * @param t - Translation function from useLanguage hook
 * @returns Localized stage string, or original if no translation found
 */
export const getLocalizedStage = (stage: string, t: TranslateFunction): string => {
    const key = `stage.${stage.toLowerCase().replace(/\s+/g, '')}`;
    const localized = t(key);
    return localized === key ? stage : localized;
};

/**
 * Get localized role name
 * @param role - The role string to localize (e.g., "CEO", "Lead Engineer")
 * @param t - Translation function from useLanguage hook
 * @returns Localized role string, or original if no translation found
 */
export const getLocalizedRole = (role: string, t: TranslateFunction): string => {
    const key = `role.${role.toLowerCase().replace(/\s+/g, '')}`;
    const localized = t(key);
    return localized === key ? role : localized;
};
