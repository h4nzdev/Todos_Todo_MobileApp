const { width } = Dimensions.get("window");

import { Dimensions, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a", // Darker, more modern slate
  },

  // Welcome Screen Styles
  welcomeContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  welcomeContent: {
    alignItems: "center",
    maxWidth: 320,
  },
  welcomeIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(99, 102, 241, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  welcomeIconText: {
    fontSize: 32,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#f8fafc",
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  usernameContainer: {
    width: "100%",
    marginBottom: 16,
  },
  usernameLabel: {
    fontSize: 14,
    color: "#cbd5e1",
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  usernameInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },
  usernameIcon: {
    marginRight: 12,
    fontSize: 16,
    color: "#94a3b8",
  },
  usernameInput: {
    flex: 1,
    color: "#f8fafc",
    fontSize: 16,
  },
  getStartedButton: {
    backgroundColor: "#6366f1",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  floatingAddButtonText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "300",
  },
  getStartedButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  getStartedArrow: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },

  // Header Styles
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    backgroundColor: "#1e293b",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  headerGreeting: {
    fontSize: 16,
    color: "#94a3b8",
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#f8fafc",
    letterSpacing: -0.5,
  },
  headerStats: {
    alignItems: "center",
  },
  statsNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#6366f1",
  },
  statsLabel: {
    fontSize: 12,
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // Progress Bar Styles
  progressContainer: {
    gap: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#334155",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#22c55e",
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: "#94a3b8",
    textAlign: "center",
  },

  // Todo List Styles
  todoList: {
    flex: 1,
  },
  todoListContent: {
    padding: 24,
    paddingBottom: 100,
  },
  todoItem: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#6366f1",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  todoItemCompleted: {
    borderLeftColor: "#22c55e",
    backgroundColor: "#0f2a1a",
  },
  todoMainContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  todoLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#475569",
    marginRight: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800",
  },
  todoTextContainer: {
    flex: 1,
    gap: 8,
  },
  todoTitle: {
    fontSize: 16,
    color: "#f8fafc",
    fontWeight: "500",
    lineHeight: 22,
  },
  todoTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#64748b",
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  timeIcon: {
    fontSize: 12,
  },
  todoTime: {
    fontSize: 12,
    color: "#94a3b8",
    fontWeight: "500",
  },
  todoActions: {
    flexDirection: "row",
    gap: 8,
    marginLeft: 16,
    marginTop: 10,
  },
  editButton: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#f59e0b",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButton: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtonText: {
    fontSize: 14,
  },

  // Empty State Styles
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 48,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 24,
  },
  emptyStateTitle: {
    fontSize: 22,
    color: "#f8fafc",
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  emptyStateText: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
  },

  // Floating Add Button Styles
  floatingAddButton: {
    position: "absolute",
    bottom: 10,
    right: 10,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#1e293b",
    margin: 24,
    borderRadius: 20,
    width: width - 48,
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
    paddingBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#f8fafc",
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    color: "#9ca3af",
    fontSize: 16,
    fontWeight: "500",
  },
  inputContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: "#94a3b8",
    fontWeight: "600",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: "#0f172a",
    borderRadius: 12,
    padding: 16,
    color: "#f8fafc",
    fontSize: 16,
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#334155",
  },
  modalButtons: {
    flexDirection: "row",
    padding: 24,
    paddingTop: 8,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#374151",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#d1d5db",
    fontSize: 16,
    fontWeight: "600",
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#6366f1",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
