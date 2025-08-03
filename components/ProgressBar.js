import {
  Text,
  View,
} from "react-native";
import { styles } from "../style/styles";

const ProgressBar = ({ todos }) => {
  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>
      <Text style={styles.progressText}>
        {completedCount} of {totalCount} completed
      </Text>
    </View>
  );
};

export default ProgressBar;
