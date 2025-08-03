import {
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { styles } from "../style/styles";

const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete }) => {
  return (
    <TouchableOpacity
      style={[styles.todoItem, todo.completed && styles.todoItemCompleted]}
      onPress={() => onToggleComplete(todo.id)}
      activeOpacity={0.7}
    >
      <View style={styles.todoMainContent}>
        <View style={styles.todoLeft}>
          <View
            style={[styles.checkbox, todo.completed && styles.checkboxChecked]}
          >
            {todo.completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <View style={styles.todoTextContainer}>
            <Text
              style={[
                styles.todoTitle,
                todo.completed && styles.todoTitleCompleted,
              ]}
            >
              {todo.title}
            </Text>
            {todo.time !== "No time set" && (
              <View style={styles.timeContainer}>
                <Text style={styles.timeIcon}>⏰</Text>
                <Text style={styles.todoTime}>{todo.time}</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <View style={styles.todoActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={(e) => {
            e.stopPropagation();
            onEdit(todo);
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={(e) => {
            e.stopPropagation();
            onDelete(todo.id);
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.actionButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default TodoItem;
