import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  label: {
    color: "gray",
    fontSize: 14,
    width: 80
  },
  text: {
    flex: 1,
    textAlign: "left",
    marginLeft: 8,
    fontSize: 14
  },
  modalBtn: {
    height: 48,
    width: "49%",
    maxWidth: 170,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnSecondary: {
    backgroundColor: "#ccc"
  },
  textBold: {
    fontWeight: "bold"
  }
});

export default styles;
