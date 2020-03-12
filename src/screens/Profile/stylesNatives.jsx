import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    paddingBottom: 0
    // marginTop: 8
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
    backgroundColor: "#fff"
  },
  input: {
    width: "99%",
    height: 55,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    color: "gray",
    borderRadius: 5,
    overflow: "hidden"
  },
  label: {
    paddingLeft: 5,
    fontSize: 14,
    fontWeight: "bold",
    color: "gray"
  }
});

export default styles;
