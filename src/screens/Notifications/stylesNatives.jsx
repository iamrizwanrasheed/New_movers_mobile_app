import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  item: {
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 0.7,
  },
  title: {
    fontSize: 12,
    fontWeight: "500"
  },
  header: {
    flex:2,
    flexDirection:"row",
    justifyContent: 'space-between',
  },
  contentView: {
    flex:3,
    flexDirection:"row",
    justifyContent: 'space-between',
    marginTop: 10,
    width: '80%',
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 50
  },
  message: {
    fontSize: 12,
    marginLeft: 8
  }
});

export default styles;
