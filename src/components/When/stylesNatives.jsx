import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  formItem: {
    // paddingTop: 16,
    // marginLeft: 32,
    // marginRight: 32
  },
  // textInput: {
  //   height: 40,
  //   fontSize: 16,
  //   paddingLeft: 10,
  //   borderColor: "#cccccc",
  //   borderWidth: 1,
  //   color: "#444444",
  //   backgroundColor:'white',
  //   borderRadius:4
  //   // marginLeft:-10
  // },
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
  }
});

export default styles;
