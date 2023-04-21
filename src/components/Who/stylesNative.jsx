import { StyleSheet, Dimensions } from "react-native";
import { Colors } from "../../constants/colors";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  formItem: {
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
  contentInput: {
    flex: 1,
    marginRight: 0,
    justifyContent: "center",
    alignItems: "center"
  },
  inputContainerStyle: {
    width: "100%",
    height: 56,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: Colors.blue3
  },
  labelSubSource: {
    paddingLeft: 5,
    color: Colors.blue3,
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16
  },
  formRow: {
    flexDirection: "row",
    minwidth: "100%",
    marginBottom: 16,
  },
});

export default styles;
