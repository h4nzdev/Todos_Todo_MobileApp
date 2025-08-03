import { useState } from "react";
import { Text, View, TouchableOpacity, TextInput, Alert } from "react-native";
import { styles } from "../style/styles";

const WelcomeScreen = ({ onGetStarted }) => {
  const [username, setUsername] = useState("");

  const handleGetStarted = () => {
    if (username.trim()) {
      onGetStarted(username.trim());
    } else {
      Alert.alert("Hold on!", "Please enter your name to continue");
    }
  };

  return (
    <View style={styles.welcomeContainer}>
      <View style={styles.welcomeContent}>
        <View style={styles.welcomeIcon}>
          <Text style={styles.welcomeIconText}>✨</Text>
        </View>
        <Text style={styles.welcomeTitle}>Welcome to Todos</Text>
        <Text style={styles.welcomeSubtitle}>
          Organize your life with beautiful, time-based task management
        </Text>

        <View style={styles.usernameContainer}>
          <Text style={styles.usernameLabel}>What should we call you?</Text>
          <View style={styles.usernameInputContainer}>
            <Text style={styles.usernameIcon}>👤</Text>
            <TextInput
              style={styles.usernameInput}
              placeholder="Enter your name"
              placeholderTextColor="#64748b"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="words"
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.getStartedButton}
          onPress={handleGetStarted}
          activeOpacity={0.8}
        >
          <Text style={styles.getStartedButtonText}>Let's get started</Text>
          <Text style={styles.getStartedArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WelcomeScreen;
