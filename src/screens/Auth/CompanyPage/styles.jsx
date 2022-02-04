import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffff",
    justifyContent: "center",
  },
  image: {
    width: 300,
    height: 50,
    alignSelf: "center"
  },
  goButton: {
    width: 0.53 * window.width,
    height: 56,
    backgroundColor: "#4285f4",
    borderRadius: 100,
    marginTop: 55,
    justifyContent: "center",
    alignSelf: "center",
    flexDirection: "row"
  },
  goButtonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold"
  },
  goButtonText1: {
    color: "#4285f4",
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    textAlign:'center',
    marginTop:20
  },
  btnTxtView:{
    marginTop:40
  }
});

export default styles;
