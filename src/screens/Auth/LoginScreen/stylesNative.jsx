import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffff",
    justifyContent: "center"
  },
  formItem: {
    paddingTop: 16,
    marginLeft: 32,
    marginRight: 32
  },
  textInput: {
    height: 56,
    fontSize: 20,
    paddingLeft: 16,
    borderColor: "#BDBDBD",
    borderWidth: 1,
    color: "black",
    backgroundColor: "white"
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
  customLinks: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 0,
    paddingTop: 50
  },
  customLeftLink: {
    display: 'flex',
    flexDirection: 'column',
    color: 'blue'
  },
  customRightLink: {
    display: 'flex',
    flexDirection: 'column',
    color: 'blue'
  }
});

export default styles;
