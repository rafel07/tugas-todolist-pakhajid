import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

const EmptyState = ({ category }) => {
    return (
        <View style={styles.container}>
            <View style={styles.iconCircle}>
                <Ionicons name="checkmark-done-outline" size={48} color={COLORS.gradientStart} />
            </View>
            <Text style={styles.title}>
                {category && category !== 'All'
                    ? `No ${category} tasks`
                    : 'No tasks yet'}
            </Text>
            <Text style={styles.subtitle}>
                Tap the + button below to create your first task
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 60,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: `${COLORS.gradientStart}15`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textMuted,
        textAlign: 'center',
        lineHeight: 22,
    },
});

export default EmptyState;
