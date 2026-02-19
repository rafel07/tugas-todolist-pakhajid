import React, { useRef, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Pressable,
    StyleSheet,
    Animated,
    PanResponder,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, PRIORITIES, CATEGORIES, SHADOWS } from '../constants/theme';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = -80;

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
    const translateX = useRef(new Animated.Value(0)).current;
    const itemHeight = useRef(new Animated.Value(1)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;

    // Use refs to always have latest callbacks in PanResponder
    const onDeleteRef = useRef(onDelete);
    onDeleteRef.current = onDelete;
    const todoRef = useRef(todo);
    todoRef.current = todo;

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => false,
            onMoveShouldSetPanResponder: (_, gestureState) => {
                return Math.abs(gestureState.dx) > 15 && Math.abs(gestureState.dy) < 10;
            },
            onPanResponderMove: (_, gestureState) => {
                if (gestureState.dx < 0) {
                    translateX.setValue(gestureState.dx);
                }
            },
            onPanResponderRelease: (_, gestureState) => {
                if (gestureState.dx < SWIPE_THRESHOLD) {
                    Animated.timing(translateX, {
                        toValue: -SCREEN_WIDTH,
                        duration: 250,
                        useNativeDriver: true,
                    }).start(() => {
                        Animated.timing(itemHeight, {
                            toValue: 0,
                            duration: 200,
                            useNativeDriver: false,
                        }).start(() => onDeleteRef.current(todoRef.current.id));
                    });
                } else {
                    Animated.spring(translateX, {
                        toValue: 0,
                        useNativeDriver: true,
                        bounciness: 8,
                    }).start();
                }
            },
        })
    ).current;

    const priority = PRIORITIES.find((p) => p.id === todo.priority) || PRIORITIES[0];
    const category = CATEGORIES.find((c) => c.id === todo.category);
    const categoryColor = category ? category.color : COLORS.gradientStart;

    const handleToggle = useCallback(() => {
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                bounciness: 12,
            }),
        ]).start();
        onToggle(todo.id, !todo.completed);
    }, [todo.id, todo.completed, onToggle]);

    return (
        <Animated.View
            style={[
                styles.outerContainer,
                {
                    opacity: itemHeight,
                    transform: [{ scale: itemHeight }],
                },
            ]}
        >
            {/* Delete background */}
            <View style={styles.deleteBackground}>
                <Ionicons name="trash" size={22} color={COLORS.textPrimary} />
                <Text style={styles.deleteText}>Delete</Text>
            </View>

            <Animated.View
                style={[
                    styles.container,
                    SHADOWS.card,
                    {
                        transform: [{ translateX }, { scale: scaleAnim }],
                    },
                ]}
                {...panResponder.panHandlers}
            >
                {/* Priority indicator line */}
                <View style={[styles.priorityLine, { backgroundColor: priority.color }]} />

                <View style={styles.content}>
                    {/* Checkbox — separate pressable, NOT nested inside edit touchable */}
                    <Pressable
                        onPress={handleToggle}
                        style={styles.checkboxContainer}
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 4 }}
                    >
                        <View
                            style={[
                                styles.checkbox,
                                todo.completed && {
                                    backgroundColor: COLORS.success,
                                    borderColor: COLORS.success,
                                },
                            ]}
                        >
                            {todo.completed ? (
                                <Ionicons name="checkmark" size={14} color={COLORS.textPrimary} />
                            ) : null}
                        </View>
                    </Pressable>

                    {/* Text content — tapping this opens edit */}
                    <Pressable
                        onPress={() => onEdit(todo)}
                        style={styles.textContent}
                    >
                        <Text
                            style={[
                                styles.title,
                                todo.completed && styles.titleCompleted,
                            ]}
                            numberOfLines={1}
                        >
                            {todo.title}
                        </Text>
                        {todo.description ? (
                            <Text style={styles.description} numberOfLines={1}>
                                {todo.description}
                            </Text>
                        ) : null}
                        <View style={styles.metaRow}>
                            <View style={[styles.categoryBadge, { backgroundColor: `${categoryColor}20` }]}>
                                <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />
                                <Text style={[styles.categoryText, { color: categoryColor }]}>
                                    {todo.category}
                                </Text>
                            </View>
                            <View style={[styles.priorityBadge, { backgroundColor: `${priority.color}20` }]}>
                                <Text style={[styles.priorityText, { color: priority.color }]}>
                                    {priority.label}
                                </Text>
                            </View>
                        </View>
                    </Pressable>
                </View>
            </Animated.View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        marginHorizontal: 20,
        marginBottom: 12,
    },
    deleteBackground: {
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: 100,
        backgroundColor: COLORS.danger,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        gap: 6,
    },
    deleteText: {
        color: COLORS.textPrimary,
        fontWeight: '600',
        fontSize: 13,
    },
    container: {
        backgroundColor: COLORS.bgCard,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
        overflow: 'hidden',
        flexDirection: 'row',
    },
    priorityLine: {
        width: 4,
    },
    content: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 14,
    },
    checkboxContainer: {
        padding: 4,
    },
    checkbox: {
        width: 26,
        height: 26,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: COLORS.borderLight,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContent: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    titleCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.textMuted,
    },
    description: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    metaRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 4,
    },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    categoryDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    categoryText: {
        fontSize: 11,
        fontWeight: '600',
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    priorityText: {
        fontSize: 11,
        fontWeight: '600',
    },
});

export default TodoItem;
