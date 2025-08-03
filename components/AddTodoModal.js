import {
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import { styles } from "../style/styles";
import { useState } from "react";

const AddTodoModal = ({ visible, onClose, onAddTodo }) => {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  const handleAddTodo = () => {
    if (title.trim()) {
      onAddTodo({
        id: Date.now().toString(),
        title: title.trim(),
        time: time.trim() || "No time set",
        completed: false,
      });
      setTitle("");
      setTime("");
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
            <Text style={styles.modalTitle}>Create New Task</Text>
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
              onPress={handleAddTodo}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Create Task</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AddTodoModal;
