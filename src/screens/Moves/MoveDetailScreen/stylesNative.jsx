import { StyleSheet, Dimensions } from "react-native";
import {Colors} from "../../../constants/colors";

const styles = StyleSheet.create({
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 5
  },
  blueLine: {
    borderBottomColor: Colors.blue3,
    borderBottomWidth: 1,
    marginTop: 8,
    marginBottom: 8
  },
  modifiedRadio: {},
  noBottomMargin: {
    marginBottom: 0
  },
  modalBtnTextDisabled: {
    color: "#ddd",
    fontSize: 14
  },
  modalBtnText: {
    fontSize: 14
  },
  modalBtn: {
    height: 48,
    width: 128,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnDisabled: {
    height: 48,
    width: 128,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#f8f8f8",
    elevation: 0
  },
  modalBtnSecondary: {
    backgroundColor: "#eeeeee"
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 0
    // marginTop: -8
  },
  modal: {
    backgroundColor: Colors.white,
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  row: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 40,
    borderRadius: 8,
    marginLeft: 8,
    marginRight: 8
  },
  cell: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start"
  },
  cardConfirmationText: {
    fontFamily: "roboto-bold",
    fontSize: 12,
    color: Colors.blue5,
    fontWeight: "bold",
    marginTop: 12,
    alignSelf: "center",
    backgroundColor: Colors.blue1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 200
  },
  rowContainer: {
    flexDirection: "column",
    justifyContent: "flex-start",
    paddingLeft: 0,
  },
  badgeContainer: {
    marginLeft: 8,
    justifyContent: "center",
    alignItems: "center",
    height: 24,
    backgroundColor: "#fff"
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    textTransform: "uppercase",
    color: "#666"
  },
  label: {
    fontSize: 14,
    fontWeight: "100",
    color: "#7a7a7a"
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 8,
    marginBottom: 8,
    color: "#444"
  },
  title: {
    fontWeight: "bold",
    color: Colors.blue6,
    fontSize: 16,
    marginTop: 0,
    marginBottom: 8
  },
  value: {
    fontSize: 14,
    marginRight: 5,
    marginTop: 1
  },
  divider: {
    marginBottom: 5
  },
  summaryContent: {
    flexDirection: "row",
    alignItems: "center"
  },
  buttonGroup: {
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#21416e"
  },
  smallButton: {
    backgroundColor: "#7cbcff",
    borderRadius: 4,
    padding: 12,
    elevation: 4, // Android Shadow
    shadowOpacity: 0.3, // IOS Shadow
    shadowRadius: 3,
    shadowOffset: {
      height: 0,
      width: 0
    }
  },
  smallButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500"
  },
  textInput: {
    color: "#50514c",
    backgroundColor: "white",
    fontSize: 16,
    fontWeight: "300",
    flex: 1,
    paddingLeft: 10
  },
  textContainer: {
    color: "white",
    backgroundColor: "red"
  },
  slideView: {
    backgroundColor: "white",
    opacity: 0,
    position: "absolute",
    flexDirection: "row"
  },
  slideBox: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  slideText: {
    backgroundColor: "#f3f3f3",
    borderRadius: 4,
    padding: 4,
    margin: 2,
    color: "#404040"
  },
  goButton: {
    height: 20
  },
  box: {
    flexDirection: "column",
    flex: 1
  },
  sectionBody: {
    flexDirection: "row"
  },
  sectionHeading: {
    padding: 3,
    backgroundColor: "#e9e9e9",
    borderRadius: 4
  },
  heading: {
    fontSize: 12
  },
  sectionFieldBox: {
    flex: 4,
    flexDirection: "column"
  },
  sectionFieldRow: {
    flexDirection: "row"
  },
  sectionRow: {
    flexDirection: "column",
    marginVertical: 3
  },
  total: {
    flexDirection: "column"
  },
  totalText: {
    fontSize: 10
  },
  sectionTotal: {
    flex: 1,
    marginLeft: 5,
    borderLeftWidth: 1,
    borderLeftColor: "#d0d0d0",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center"
  },
  totalVal: {
    borderBottomWidth: 1
  },
  wrapVal: {
    borderBottomWidth: 1,
    padding: 1
  },
  actionButton: {
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
    padding: 0,
    height: 45,
    flexDirection: "row"
  },
  confirmButton: {
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0
  },
  confirmName: {
    fontSize: 12,
    color: Colors.white,
    marginLeft: -7
  },
  startmoveButton: {
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  timerView: {
    width: Dimensions.get("window").width * 0.4,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row"
  },
  pauseORresumeButton: {
    width: Dimensions.get("window").width * 0.3,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    justifyContent: "center",
    borderRadius: 0,
    flexDirection: "column"
  },
  stopButton: {
    width: Dimensions.get("window").width * 0.3,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    justifyContent: "center",
    borderRadius: 0,
    flexDirection: "column"
  },
  completeButton: {
    backgroundColor: "#4285f4",
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0
  },
  dollarIcon: {
    flexDirection: "row"
  },
  spinnerTextStyle: {
    color: Colors.white
  },
  circle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center"
  },
  checkedCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#4285f4"
  },

});

export default styles;
