import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingBottom: 0
  },
  sectionContainer: {
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  pickerWrapper: {
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: "#ccc",
    overflow: "hidden",
    height: 55,
    backgroundColor: "#fff",
    paddingLeft: 5
  },
  input: {
    width: "99%",
    height: 55,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    color: "#aaa",
    borderRadius: 5,
    overflow: "hidden",
    paddingLeft: 5
  },
  label: {
    paddingLeft: 5,
    fontSize: 14,
    fontWeight: "bold",
    color: "#aaaaaa"
  },
  dataView: {
    marginTop: 15,
    textAlign: "center"
  },
  dataText: {
    textAlign: "center",
    fontSize: 16,
    color: "grey"
  }
});

export default styles;
