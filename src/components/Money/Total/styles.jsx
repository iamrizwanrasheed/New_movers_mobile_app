import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline"
  },
  BottomContainer: {
    marginTop: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline"
  },
  amount: {
    fontSize: 15,
    fontWeight: "bold"
  },
  total: {
    marginTop: 5
  },
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 2,
    marginBottom: 1
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: "bold"
  },
});

export default styles;
