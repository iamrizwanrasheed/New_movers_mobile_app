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
  goButton: {
    width: 0.97 * window.width,
    height: 66,
    backgroundColor: "#aaa",
    borderRadius: 32,
    marginTop: 15,
    justifyContent: "center",
    alignSelf: "center",
    flexDirection: "row"
  },
  goButtonNext: {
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
    marginLeft: 32,
    marginRight: 32,
    borderBottomWidth: 0,
  },
  customRightLink: {
    display: "flex",
    marginLeft: "auto",
    color: '#4285f4',
    fontFamily: 'Open Sans',
    fontWeight: "bold"
  }
});

export default styles;
