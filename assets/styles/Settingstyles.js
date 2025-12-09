import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#e0f7fa", 
  },
  content: {
    backgroundColor: "#ffffff", 
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5, 
  },
  card: {
    backgroundColor: "#ffffff", 
    borderRadius: 15,
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5, 
    borderWidth: 1,
    borderColor: "#e0e0e0", 
  },
  Emoji: {
    fontSize: 60, 
    textAlign: "center",
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16, 
    color: "#333", 
    lineHeight: 24, 
    textAlign: "center",
    fontWeight: "bold", 
  },
  cardTitle: {
    fontSize: 20, 
    fontWeight: "bold",
    color: "#2b2b2b", 
    marginBottom: 15,
    textAlign: "center",
  },
  exitcard: {
    backgroundColor: "#ff5722", 
    borderRadius: 15,
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#e0e0e0", 
  },
});

export default styles;
