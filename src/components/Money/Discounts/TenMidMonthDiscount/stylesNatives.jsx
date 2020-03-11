import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 10
  },
  sectionContainer: {
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  sectionHeader: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  titleAndIcon: {
    flexDirection: "row",
    alignItems: "baseline"
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: "bold"
  },
  icon: {
    color: "gray",
    paddingBottom: 2
  },
  amount: {
    fontSize: 15
  },
  input: {
    width: "99%",
    height: 55,
    backgroundColor: "#f5f5f5",
    borderColor: "#ccc",
    borderRadius: 5,
    overflow: "hidden"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  },
  pickerWrapper: {
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: "#ccc",
    overflow: "hidden",
    height: 55,
    backgroundColor: "#f5f5f5"
  }
});

export default styles;
