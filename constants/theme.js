export const COLORS = {
    // Background
    bgPrimary: '#0F0F1A',
    bgSecondary: '#1A1A2E',
    bgCard: '#16213E',
    bgCardLight: '#1E2A4A',
    bgModal: '#0D0D1A',

    // Accent gradients
    gradientStart: '#667EEA',
    gradientEnd: '#764BA2',
    gradientAlt1: '#F093FB',
    gradientAlt2: '#F5576C',
    gradientCyan: '#4FACFE',
    gradientBlue: '#00F2FE',

    // Text
    textPrimary: '#FFFFFF',
    textSecondary: '#A0AEC0',
    textMuted: '#718096',
    textAccent: '#667EEA',

    // Priority colors
    priorityHigh: '#F5576C',
    priorityMedium: '#FECA57',
    priorityLow: '#48BB78',

    // Category colors
    categoryWork: '#667EEA',
    categoryPersonal: '#F093FB',
    categoryShopping: '#FECA57',
    categoryHealth: '#48BB78',
    categoryStudy: '#4FACFE',

    // UI
    border: 'rgba(255, 255, 255, 0.08)',
    borderLight: 'rgba(255, 255, 255, 0.15)',
    overlay: 'rgba(0, 0, 0, 0.6)',
    success: '#48BB78',
    danger: '#F5576C',

    // Glass
    glass: 'rgba(255, 255, 255, 0.05)',
    glassLight: 'rgba(255, 255, 255, 0.08)',
    glassBorder: 'rgba(255, 255, 255, 0.12)',
};

export const CATEGORIES = [
    { id: 'All', label: 'All', icon: 'apps', color: COLORS.gradientStart },
    { id: 'Work', label: 'Work', icon: 'briefcase', color: COLORS.categoryWork },
    { id: 'Personal', label: 'Personal', icon: 'person', color: COLORS.categoryPersonal },
    { id: 'Shopping', label: 'Shopping', icon: 'cart', color: COLORS.categoryShopping },
    { id: 'Health', label: 'Health', icon: 'heart', color: COLORS.categoryHealth },
    { id: 'Study', label: 'Study', icon: 'book', color: COLORS.categoryStudy },
];

export const PRIORITIES = [
    { id: 1, label: 'Low', color: COLORS.priorityLow },
    { id: 2, label: 'Medium', color: COLORS.priorityMedium },
    { id: 3, label: 'High', color: COLORS.priorityHigh },
];

export const SHADOWS = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    soft: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
};
