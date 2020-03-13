import { StyleSheet, Dimensions } from "react-native";

const styles = StyleSheet.create({
  activition: {
    padding: 10,
    justifyContent: "center",
    flex: 1,
    backgroundColor: "#fff",
    width: Dimensions.get("window").width
  },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  statementContent: { backgroundColor: "#fff", flex: 1 }
});

export default styles;
