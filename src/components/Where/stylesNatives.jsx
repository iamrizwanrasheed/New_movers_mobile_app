import { StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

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
    height: 40,
    minWidth: 80,
    justifyContent: "center",
    borderRadius: 4,
    marginTop: 0,
    elevation: 0,
    marginRight: 16,
    paddingLeft: 10,
    paddingRight: 16,
  },
  modalBtnSecondary: {
    backgroundColor: Colors.blue3,
  },
  modalBtnTertiary: {
    backgroundColor: Colors.blue1,
  },
  modalBtnText: {
    color: Colors.white,
    textTransform: "capitalize",
    marginRight: 0,
    paddingRight: 0,
    paddingLeft: 10
  },
  modalBtnTextSecondary: {
    color: Colors.blue5
  },
  modalBtnTextTertiary: {
    color: Colors.blue4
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
    borderBottomColor: Colors.blue3,
    paddingBottom: 8,
    paddingTop: 0,
    marginBottom: 16,
    alignItems: "center"
  },
  locationContent: {
    paddingLeft: 4,
    fontSize: 16,
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    color: Colors.blue6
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
  formRow: {
    flexDirection: "row",
    // minwidth: "100%",
    marginBottom: 16,
  },
  btnText: {
    color: Colors.blue5
  },
  btnText2: {
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    color: Colors.blue4
  },
  btnRow: {
    flexDirection: "row",
    marginBottom: 24, 
    marginTop: 0,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.redbam
  }
  
});

export default styles;
