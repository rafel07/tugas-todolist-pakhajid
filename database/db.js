import * as SQLite from 'expo-sqlite';

let db = null;

export const getDatabase = async () => {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('todos.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      category TEXT DEFAULT 'Personal',
      priority INTEGER DEFAULT 1,
      completed INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );
  `);
  return db;
};

export const addTodo = async (title, description, category, priority) => {
  const database = await getDatabase();
  const result = await database.runAsync(
    'INSERT INTO todos (title, description, category, priority) VALUES (?, ?, ?, ?)',
    [title, description || '', category || 'Personal', priority || 1]
  );
  return result.lastInsertRowId;
};

export const getTodos = async (category = null) => {
  const database = await getDatabase();
  if (category && category !== 'All') {
    return await database.getAllAsync(
      'SELECT * FROM todos WHERE category = ? ORDER BY completed ASC, priority DESC, created_at DESC',
      [category]
    );
  }
  return await database.getAllAsync(
    'SELECT * FROM todos ORDER BY completed ASC, priority DESC, created_at DESC'
  );
};

export const updateTodo = async (id, title, description, category, priority) => {
  const database = await getDatabase();
  await database.runAsync(
    'UPDATE todos SET title = ?, description = ?, category = ?, priority = ? WHERE id = ?',
    [title, description || '', category || 'Personal', priority || 1, id]
  );
};

export const toggleComplete = async (id, completed) => {
  const database = await getDatabase();
  await database.runAsync(
    'UPDATE todos SET completed = ? WHERE id = ?',
    [completed ? 1 : 0, id]
  );
};

export const deleteTodo = async (id) => {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM todos WHERE id = ?', [id]);
};

export const searchTodos = async (query) => {
  const database = await getDatabase();
  return await database.getAllAsync(
    'SELECT * FROM todos WHERE title LIKE ? OR description LIKE ? ORDER BY completed ASC, priority DESC, created_at DESC',
    [`%${query}%`, `%${query}%`]
  );
};
