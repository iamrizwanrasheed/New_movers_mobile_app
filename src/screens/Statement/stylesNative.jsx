import { StyleSheet, Dimensions } from "react-native";

const styles = StyleSheet.create({
  contentStatement: { backgroundColor: "#fff", flex: 1 },
  contentNotFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  textNotFound: { fontSize: 18 },
  styleActivity: {
    padding: 10,
    justifyContent: "center",
    flex: 1,
    backgroundColor: "#fff",
    width: Dimensions.get("window").width
  }
});

export default styles;
