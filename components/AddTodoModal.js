import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Modal,
    KeyboardAvoidingView,
    Platform,
    Animated,
    ScrollView,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, CATEGORIES, PRIORITIES, SHADOWS } from '../constants/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const AddTodoModal = ({ visible, onClose, onSave, editTodo }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Personal');
    const [priority, setPriority] = useState(1);

    const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

    useEffect(() => {
        if (visible) {
            if (editTodo) {
                setTitle(editTodo.title);
                setDescription(editTodo.description || '');
                setCategory(editTodo.category || 'Personal');
                setPriority(editTodo.priority || 1);
            } else {
                setTitle('');
                setDescription('');
                setCategory('Personal');
                setPriority(1);
            }
            Animated.spring(slideAnim, {
                toValue: 0,
                useNativeDriver: true,
                damping: 20,
                stiffness: 150,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: SCREEN_HEIGHT,
                duration: 250,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const handleSave = () => {
        if (!title.trim()) return;
        onSave({
            id: editTodo?.id,
            title: title.trim(),
            description: description.trim(),
            category,
            priority,
        });
        onClose();
    };

    const editableCategories = CATEGORIES.filter((c) => c.id !== 'All');

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.overlay}
            >
                <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
                <Animated.View
                    style={[
                        styles.modalContainer,
                        { transform: [{ translateY: slideAnim }] },
                    ]}
                >
                    <View style={styles.handle} />
                    <Text style={styles.modalTitle}>
                        {editTodo ? 'Edit Task' : 'New Task'}
                    </Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Title */}
                        <Text style={styles.label}>Title</Text>
                        <TextInput
                            style={styles.input}
                            value={title}
                            onChangeText={setTitle}
                            placeholder="What needs to be done?"
                            placeholderTextColor={COLORS.textMuted}
                            autoFocus
                        />

                        {/* Description */}
                        <Text style={styles.label}>Description (optional)</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Add some details..."
                            placeholderTextColor={COLORS.textMuted}
                            multiline
                            numberOfLines={3}
                        />

                        {/* Category */}
                        <Text style={styles.label}>Category</Text>
                        <View style={styles.optionsRow}>
                            {editableCategories.map((cat) => (
                                <TouchableOpacity
                                    key={cat.id}
                                    onPress={() => setCategory(cat.id)}
                                    style={[
                                        styles.optionChip,
                                        category === cat.id && {
                                            backgroundColor: `${cat.color}25`,
                                            borderColor: cat.color,
                                        },
                                    ]}
                                >
                                    <Ionicons
                                        name={cat.icon}
                                        size={14}
                                        color={category === cat.id ? cat.color : COLORS.textMuted}
                                    />
                                    <Text
                                        style={[
                                            styles.optionText,
                                            category === cat.id && { color: cat.color },
                                        ]}
                                    >
                                        {cat.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Priority */}
                        <Text style={styles.label}>Priority</Text>
                        <View style={styles.priorityRow}>
                            {PRIORITIES.map((p) => (
                                <TouchableOpacity
                                    key={p.id}
                                    onPress={() => setPriority(p.id)}
                                    style={[
                                        styles.priorityChip,
                                        priority === p.id && {
                                            backgroundColor: `${p.color}25`,
                                            borderColor: p.color,
                                        },
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.priorityDot,
                                            { backgroundColor: p.color },
                                        ]}
                                    />
                                    <Text
                                        style={[
                                            styles.priorityText,
                                            priority === p.id && { color: p.color },
                                        ]}
                                    >
                                        {p.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    {/* Save button */}
                    <TouchableOpacity onPress={handleSave} activeOpacity={0.85}>
                        <LinearGradient
                            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.saveButton}
                        >
                            <Ionicons name={editTodo ? 'checkmark' : 'add'} size={22} color="#FFF" />
                            <Text style={styles.saveButtonText}>
                                {editTodo ? 'Update Task' : 'Add Task'}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: COLORS.overlay,
    },
    modalContainer: {
        backgroundColor: COLORS.bgModal,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        padding: 24,
        paddingBottom: 36,
        maxHeight: SCREEN_HEIGHT * 0.85,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.textMuted,
        alignSelf: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: 8,
        marginTop: 12,
    },
    input: {
        backgroundColor: COLORS.bgCard,
        borderRadius: 14,
        padding: 16,
        fontSize: 16,
        color: COLORS.textPrimary,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    textArea: {
        minHeight: 80,
        textAlignVertical: 'top',
    },
    optionsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    optionChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 12,
        backgroundColor: COLORS.glass,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    optionText: {
        fontSize: 13,
        fontWeight: '500',
        color: COLORS.textMuted,
    },
    priorityRow: {
        flexDirection: 'row',
        gap: 10,
    },
    priorityChip: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: COLORS.glass,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    priorityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    priorityText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.textMuted,
    },
    saveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 16,
        borderRadius: 16,
        marginTop: 20,
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
});

export default AddTodoModal;
