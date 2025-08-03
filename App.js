import React, { useState } from "react";
import {
  StatusBar,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import WelcomeScreen from "./components/WelcomeScreen";
import TodoItem from "./components/TodoItem";
import AddTodoModal from "./components/AddTodoModal";
import EditTodoModal from "./components/EditTodoModal";
import { styles } from "./style/styles";
import ProgressBar from "./components/ProgressBar";

// Main App Component
export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [username, setUsername] = useState("");
  const [todos, setTodos] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // Add new todo
  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  };

  // Toggle todo completion
  const toggleTodoComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Edit todo
  const editTodo = (updatedTodo) => {
    setTodos(
      todos.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
    );
  };

  // Delete todo
  const deleteTodo = (id) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setTodos(todos.filter((todo) => todo.id !== id)),
      },
    ]);
  };

  // Handle edit button press
  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    setShowEditModal(true);
  };

  // Show welcome screen first
  if (showWelcome) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <WelcomeScreen
          onGetStarted={(name) => {
            setUsername(name);
            setShowWelcome(false);
          }}
        />
      </View>
    );
  }

  // Main app screen
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerGreeting}>Hello, {username}! 👋</Text>
            <Text style={styles.headerTitle}>My Tasks</Text>
          </View>
          <View style={styles.headerStats}>
            <Text style={styles.statsNumber}>{todos.length}</Text>
            <Text style={styles.statsLabel}>tasks</Text>
          </View>
        </View>
        {todos.length > 0 && <ProgressBar todos={todos} />}
      </View>

      {/* Todo List */}
      {todos.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>📝</Text>
          <Text style={styles.emptyStateTitle}>Ready to be productive?</Text>
          <Text style={styles.emptyStateText}>
            Create your first task to get started on your journey to better
            organization
          </Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoItem
              todo={item}
              onToggleComplete={toggleTodoComplete}
              onEdit={handleEditTodo}
              onDelete={deleteTodo}
            />
          )}
          style={styles.todoList}
          contentContainerStyle={styles.todoListContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Fixed Add Button */}
      <TouchableOpacity
        style={styles.floatingAddButton}
        onPress={() => setShowAddModal(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.floatingAddButtonText}>+</Text>
      </TouchableOpacity>

      {/* Add Todo Modal */}
      <AddTodoModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddTodo={addTodo}
      />

      {/* Edit Todo Modal */}
      <EditTodoModal
        visible={showEditModal}
        todo={editingTodo}
        onClose={() => {
          setShowEditModal(false);
          setEditingTodo(null);
        }}
        onEditTodo={editTodo}
      />
    </View>
  );
}
