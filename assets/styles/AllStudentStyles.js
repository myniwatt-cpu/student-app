import { StyleSheet } from 'react-native';

const AllStudentStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f4f4f4', 
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 12,
    borderRadius: 12, 
    elevation: 8, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderColor: '#e1e1e1', 
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2a2a2a', 
    marginBottom: 15,
  },
  cardText: {
    fontSize: 16,
    color: '#555', 
    lineHeight: 22, 
  },
  cardFooter: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#888', 
  },
  cardButton: {
    backgroundColor: '#4CAF50', 
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default AllStudentStyles;
