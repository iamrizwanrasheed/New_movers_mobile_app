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
    height: 45,
    minWidth: 120,
    justifyContent: "center",
    borderRadius: 200,
    marginTop: 10,
    // backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnSecondary: {
    backgroundColor: "#ccc",
    paddingLeft: 15,
    paddingRight: 15
  },
  textBold: {
    fontWeight: "bold"
  },
  inputContainerStyle: {
    width: "100%",
    height: 56.2,
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#cccccc"
  },
  whereLocationContent: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingBottom: 10,
    paddingTop: 10,
    marginBottom: 5,
    alignItems: "center"
  },
  locationContent: {
    paddingLeft: 10,
    fontSize: 16,
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    color: "#666666"
  },
  contentInput: {
    flex: 2,
    marginRight: 2.5,
    justifyContent: "center",
    alignItems: "center"
  },
  loadingButton: {
    backgroundColor: "transparent",
    height: 45,
    minWidth: 120,
    justifyContent: "center",
    marginTop: 10,
    borderWidth: 0,
    elevation: 0
  },
  alertLabel: {
    paddingLeft: 5,
    color: "#666666",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16
  },
  
});

export default styles;
