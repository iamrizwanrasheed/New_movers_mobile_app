import { StyleSheet, Dimensions } from "react-native";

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
    height: 56.2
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
  contentInput: {
    flex: 1,
    marginRight: 0,
    justifyContent: "center",
    alignItems: "center"
  },
  inputContainerStyle: {
    width: "100%",
    height: 56.2,
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#cccccc"
  },
  labelSubSource: {
    paddingLeft: 5,
    color: "#666666",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16
  }
});

export default styles;
