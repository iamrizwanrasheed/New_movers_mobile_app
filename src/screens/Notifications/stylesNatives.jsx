import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  item: {
    backgroundColor: "#fff",
    padding: 10,
    marginVertical: 0.7
  },
  title: {
    fontSize: 14,
    color: "#888888",
    fontWeight: "600"
  },
  titleName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#888888",
    fontFamily: "OpenSans-bold"
  },
  iconHeader:{
    flexDirection:'row',
  },
  header: {
    flex: 2,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  contentView: {
    flex: 3,
    flexDirection: "row",
    //  justifyContent: "space-between",
    marginTop: 10,
    width: "80%"
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 50,
    backgroundColor:"#888888"
  },
  message: {
    fontSize: 12,
    color: "#888888",
  }
});

export default styles;
