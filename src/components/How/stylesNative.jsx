import { StyleSheet, Dimensions } from "react-native";
import { Colors } from "../../constants/colors";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    backgroundColor: "transparent",
    marginVertical: 5,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.blue3
  },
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
  textBold: {
    fontWeight: "900"
  },
  list: {
    backgroundColor: "#fff",
    position: "absolute"
  },
  listRow: {
    paddingVertical: 8,
    paddingHorizontal: 10
  },
  listWrapper: {
    flexDirection: "row"
  },
  listIcon: {
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.38)",
    height: 40,
    width: 40,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10
  },
  listInitials: {
    fontSize: 20,
    lineHeight: 24,
    color: "#fff"
  },
  listNameText: {
    color: "rgba(0, 0, 0, 0.87)",
    fontSize: 14,
    lineHeight: 21
  },
  listEmailText: {
    color: "rgba(0, 0, 0, 0.54)",
    fontSize: 14,
    lineHeight: 21
  },
  coveredContent: {
    zIndex: -1
  },
  howLocationContent: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: Colors.blue3,
    paddingBottom: 8,
    paddingTop: 0,
    marginBottom: 16,
    marginTop: 24,
    alignItems: "center"
  },
  locationContent: {
    paddingLeft: 4,
    fontSize: 16,
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    color: Colors.blue6
  },
});

export default styles;
