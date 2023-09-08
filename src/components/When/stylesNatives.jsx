import { StyleSheet, Dimensions } from "react-native";
import { Colors } from "../../constants/colors";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  formItem: {
    // paddingTop: 16,
    // marginLeft: 32,
    // marginRight: 32
  },
  textInput: {
    fontSize: 16,
    paddingLeft: 12,
    color: "#444444",
    marginTop: -15
  },
  textArea: {
    fontSize: 16,
    paddingLeft: 12,
    borderColor: "#cccccc",
    borderWidth: 1,
    color: "#444444",
    backgroundColor: "white",
    width: "100%",
    borderRadius: 4
  },
  image: {
    width: 230,
    height: 27,
    alignSelf: "center",
    marginBottom: 32
  },
  textError: {
    color: "red",
    marginLeft: 32
  },
  goButton: {
    width: 0.4 * window.width,
    height: 56,
    backgroundColor: "#4285f4",
    borderRadius: 100,
    marginTop: 32,
    justifyContent: "center",
    alignSelf: "center",
    flexDirection: "row"
  },
  goButtonText: {
    color: "white",
    fontSize: 20
  },
  whenNotesInputContainerStyle: {
    width: "100%",
    height: 100,
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#cccccc"
  },
  labelsWhen: {
    paddingLeft: 5,
    color: "#666666",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16
  },
  labelsWhenTwo: {
    paddingLeft: 5,
    marginBottom: 3,
    color: "#666666",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    height: 17
  },
  labelMoveDate: {
    paddingLeft: 5,
    marginBottom: 3,
    color: "#666666",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold"
  },
  dateInputStyle: {
    borderRadius: 4,
    borderColor: "#cccccc",
    borderWidth: 1,
    height: 56.2,
    backgroundColor: "white"
  },
  locationContent: {
    paddingLeft: 4,
    fontSize: 16,
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    color: Colors.blue6
  },
  contentDatePicker: {
    marginLeft: 0,
    height: 56.2,
    borderWidth: 0,
    borderBottomWidth: 0
  },
  whenLocationContent: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: Colors.blue3,
    paddingBottom: 8,
    paddingTop: 0,
    marginBottom: 16,
    marginTop: 24,
    alignItems: "center"
  },
});

export default styles;
