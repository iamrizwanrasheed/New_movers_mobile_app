import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: 50,
    paddingVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: "#eeeeee",
    borderBottomWidth: 1,
    borderColor: "#cccccc",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  headerText: {
    color: "#666",
    fontWeight: "bold",
    fontSize: 12,
    overflow: "hidden"
  },
  blockSmall: {
    width: "27%",
    textAlign: "right",
    alignSelf: "flex-end",
    alignItems: "flex-end",
    justifyContent: "flex-end"
  },
  block: {
    width: "32%",
    textAlign: "right",
    alignSelf: "flex-end",
    alignItems: "flex-end",
    justifyContent: "flex-end"
  },

  dataView: {
    marginTop: 15,
    textAlign: "center"
  },
  dataText: {
    textAlign: "center",
    fontSize: 16,
    color: "grey"
  },
  blockAlignment: {
    flex: 1,
    flexDirection: "column"
  }
});

export default styles;
