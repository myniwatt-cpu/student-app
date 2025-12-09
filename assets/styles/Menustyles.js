import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#e0f7fa", 
  },
  content: {
    backgroundColor: "#ffffff", 
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5, 
  },
  card: {
    backgroundColor: '#ffffff', 
    borderRadius: 15,
    marginHorizontal: 15,
    marginVertical: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5, 
  },
  Emoji: {
    fontSize: 55, 
    textAlign: 'center',
    marginBottom: 10, 
  },
  cardText: {
    fontSize: 16, 
    color: '#333', 
    lineHeight: 26, 
    textAlign: 'center',
  },
  cardTitle: {
    fontSize: 20, 
    fontWeight: '600', 
    color: '#2b2b2b', 
    marginBottom: 15, 
    textAlign: 'center',
  },
});

export default styles;
