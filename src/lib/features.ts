// Feature flags that can be toggled per business
export const FEATURES = {
    WHATSAPP_NOTIFICATIONS: "whatsapp",
    TELEGRAM_NOTIFICATIONS: "telegram",
    EMAIL_NOTIFICATIONS: "email",
    AI_CHAT: "ai_chat",
    PRESCRIPTIONS: "prescriptions",
    INVENTORY: "inventory",
    FINANCES: "finances",
    ONLINE_PAYMENTS: "online_payments",
    REVIEWS: "reviews",
} as const;

export type FeatureKey = (typeof FEATURES)[keyof typeof FEATURES];

// Default feature states for new businesses
export const DEFAULT_FEATURES: Record<FeatureKey, boolean> = {
    [FEATURES.WHATSAPP_NOTIFICATIONS]: false,
    [FEATURES.TELEGRAM_NOTIFICATIONS]: true,
    [FEATURES.EMAIL_NOTIFICATIONS]: true,
    [FEATURES.AI_CHAT]: true,
    [FEATURES.PRESCRIPTIONS]: true,
    [FEATURES.INVENTORY]: true,
    [FEATURES.FINANCES]: true,
    [FEATURES.ONLINE_PAYMENTS]: true,
    [FEATURES.REVIEWS]: true,
};
