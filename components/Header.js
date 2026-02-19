import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

const Header = ({ todoCount, completedCount }) => {
    const now = new Date();
    const greeting = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 18 ? 'Good Afternoon' : 'Good Evening';
    const dateStr = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <View>
                    <Text style={styles.greeting}>{greeting}</Text>
                    <Text style={styles.date}>{dateStr}</Text>
                </View>
                <LinearGradient
                    colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatarGradient}
                >
                    <Ionicons name="person" size={20} color={COLORS.textPrimary} />
                </LinearGradient>
            </View>

            <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.statsCard}
            >
                <View style={styles.statsContent}>
                    <View>
                        <Text style={styles.statsTitle}>Task Progress</Text>
                        <Text style={styles.statsSubtitle}>
                            {completedCount} of {todoCount} tasks completed
                        </Text>
                    </View>
                    <View style={styles.progressCircle}>
                        <Text style={styles.progressText}>
                            {todoCount > 0 ? Math.round((completedCount / todoCount) * 100) : 0}%
                        </Text>
                    </View>
                </View>
                <View style={styles.progressBarBg}>
                    <View
                        style={[
                            styles.progressBarFill,
                            {
                                width: todoCount > 0 ? `${(completedCount / todoCount) * 100}%` : '0%',
                            },
                        ]}
                    />
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 8,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    greeting: {
        fontSize: 26,
        fontWeight: '700',
        color: COLORS.textPrimary,
        letterSpacing: 0.3,
    },
    date: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    avatarGradient: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statsCard: {
        borderRadius: 20,
        padding: 20,
        marginBottom: 8,
    },
    statsContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    statsTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    statsSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.75)',
        marginTop: 4,
    },
    progressCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressText: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.textPrimary,
        borderRadius: 3,
    },
});

export default Header;
