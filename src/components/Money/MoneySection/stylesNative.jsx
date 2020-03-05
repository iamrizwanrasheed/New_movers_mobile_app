import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  modalBtn: {
    height: 48,
    width: 160,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnDisabled: {
    height: 48,
    width: 160,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#f8f8f8"
  },
  modalBtnSecondary: {
    backgroundColor: "#ccc"
  },
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 8,
    marginBottom: 24,
    color: "#444"
  },
  moneySectionView: {
    flex: 1,
    flexDirection: "column",
    paddingBottom: 8
  }
});

export default styles;
