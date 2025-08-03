import {
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import { styles } from "../style/styles";
import { useEffect, useState } from "react";

const EditTodoModal = ({ visible, todo, onClose, onEditTodo }) => {
  const [title, setTitle] = useState(todo?.title || "");
  const [time, setTime] = useState(todo?.time || "");

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setTime(todo.time === "No time set" ? "" : todo.time);
    }
  }, [todo]);

  const handleEditTodo = () => {
    if (title.trim()) {
      onEditTodo({
        ...todo,
        title: title.trim(),
        time: time.trim() || "No time set",
      });
      onClose();
    } else {
      Alert.alert("Error", "Please enter a todo title");
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Edit Task</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Task Title</Text>
            <TextInput
              style={styles.input}
              placeholder="What needs to be done?"
              placeholderTextColor="#64748b"
              value={title}
              onChangeText={setTitle}
              multiline
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>⏰ Time Reminder</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 2:00 PM, Tomorrow, Next Monday"
              placeholderTextColor="#64748b"
              value={time}
              onChangeText={setTime}
            />
          </View>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleEditTodo}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EditTodoModal;
