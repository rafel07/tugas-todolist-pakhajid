import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, SHADOWS } from './constants/theme';
import { getDatabase, addTodo, getTodos, updateTodo, toggleComplete, deleteTodo, searchTodos } from './database/db';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import TodoItem from './components/TodoItem';
import AddTodoModal from './components/AddTodoModal';
import EmptyState from './components/EmptyState';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchVisible, setSearchVisible] = useState(false);

  const fabScale = useRef(new Animated.Value(1)).current;

  // Initialize DB
  useEffect(() => {
    (async () => {
      await getDatabase();
      loadTodos();
    })();
  }, []);

  // Reload on category change
  useEffect(() => {
    if (!searchQuery) {
      loadTodos();
    }
  }, [activeCategory]);

  const loadTodos = async () => {
    try {
      const data = await getTodos(activeCategory);
      setTodos(data);
    } catch (e) {
      console.error('Failed to load todos:', e);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = await searchTodos(query);
      setTodos(results);
    } else {
      loadTodos();
    }
  };

  const handleSave = async (todoData) => {
    try {
      if (todoData.id) {
        await updateTodo(todoData.id, todoData.title, todoData.description, todoData.category, todoData.priority);
      } else {
        await addTodo(todoData.title, todoData.description, todoData.category, todoData.priority);
      }
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setEditTodo(null);
      loadTodos();
    } catch (e) {
      console.error('Failed to save todo:', e);
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      await toggleComplete(id, completed);
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      loadTodos();
    } catch (e) {
      console.error('Failed to toggle:', e);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      }
      loadTodos();
    } catch (e) {
      console.error('Failed to delete:', e);
    }
  };

  const handleEdit = (todo) => {
    setEditTodo(todo);
    setModalVisible(true);
  };

  const handleFabPress = () => {
    Animated.sequence([
      Animated.timing(fabScale, { toValue: 0.85, duration: 100, useNativeDriver: true }),
      Animated.spring(fabScale, { toValue: 1, useNativeDriver: true, bounciness: 12 }),
    ]).start();
    setEditTodo(null);
    setModalVisible(true);
  };

  const completedCount = todos.filter((t) => t.completed).length;

  const renderItem = ({ item }) => (
    <TodoItem
      todo={item}
      onToggle={handleToggle}
      onDelete={handleDelete}
      onEdit={handleEdit}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgPrimary} />

      {/* Header */}
      <Header todoCount={todos.length} completedCount={completedCount} />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search tasks..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Categories */}
      <CategoryFilter activeCategory={activeCategory} onSelect={setActiveCategory} />

      {/* Todo List Section Title */}
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>
          {activeCategory === 'All' ? 'All Tasks' : `${activeCategory} Tasks`}
        </Text>
        <Text style={styles.listCount}>{todos.length} tasks</Text>
      </View>

      {/* Todo List */}
      {todos.length === 0 ? (
        <EmptyState category={activeCategory} />
      ) : (
        <FlatList
          data={todos}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* FAB */}
      <Animated.View style={[styles.fabContainer, { transform: [{ scale: fabScale }] }]}>
        <TouchableOpacity onPress={handleFabPress} activeOpacity={0.85}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fab}
          >
            <Ionicons name="add" size={28} color={COLORS.textPrimary} />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Add/Edit Modal */}
      <AddTodoModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditTodo(null);
        }}
        onSave={handleSave}
        editTodo={editTodo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 50,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glass,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  listCount: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  listContent: {
    paddingBottom: 100,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    ...SHADOWS.card,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
