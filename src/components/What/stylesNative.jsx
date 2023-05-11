import { StyleSheet, Dimensions } from "react-native";
import {Colors} from "../../constants/colors";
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
    marginTop: -20,
    height: 56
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
  item: {
    flexDirection: "row",
    backgroundColor: "white",
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#cccccc",
  },
  titletext:{
    fontSize: 13,
    textAlign: "left",
    color:"#A9A9A9"
  },
  title: {
    fontSize: 15,
    fontWeight: "900",
    fontFamily: "OpenSans-bold",
    textAlign: "left",
    textTransform: "capitalize",
  },
  lablenew: {
    paddingLeft: 5,
    color: "#666666",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16,
    textTransform:"uppercase"
  },
  modalBtn: {
    height: 40,
    justifyContent: "center",
    borderRadius: 200,
    marginTop: 10,
    backgroundColor: Colors.blue3,
    paddingLeft: 24,
    paddingRight: 24,
    elevation: 0,
  },
  btnText2: {
    color: Colors.blue6,
    fontWeight: "700",
    fontSize:16,
    fontFamily:"OpenSans-bold",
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
  modal: {
    backgroundColor: "gray",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  buttonAlign:{
    alignSelf:'flex-end'
  },
  BtnText:{
    color: Colors.blue4,
    fontWeight:"700",
    fontSize:16,
    fontFamily:"OpenSans-bold",
    paddingLeft:8,
    paddingRight:16
  },
  formRow: {
    flexDirection: "row",
    // minwidth: "100%",
    marginBottom: 16,
  },
});

export default styles;
