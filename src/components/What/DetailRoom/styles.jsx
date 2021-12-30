import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  modal: {
    alignSelf: "center",
    flex: 1,
    width: "100%",
    height:"100%",
    backgroundColor:"#fff",
    marginTop:100,
    // marginBottom:160,
    // borderRadius:10,
    justifyContent: "flex-start",
    minHeight:300,
    margin:0
  },
  photoModal: {
    alignSelf: "center",
    flex: 1,
    width: "100%",
    justifyContent: "flex-end"
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "OpenSans-bold",
    fontWeight: "bold",
    textTransform: "capitalize"
  },
  titleModal: {
    fontSize: 20,
    paddingLeft: 2,
    textAlign: "left",
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    textTransform: "capitalize"
  },
  header: {
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    padding: 10,
  },
  textList: {
    fontWeight: "400",
    fontSize: 14
  },
  listItem: {
    backgroundColor: "#FFFFF7",
    borderRadius: 10,
    borderBottomWidth: 1,
    height: 45,
    elevation: 0.5,
    justifyContent: "center"
  },
  list: {
    fontSize: 20,
    textAlign: "center",
    padding: 15,
    textTransform: "capitalize"
  },
  container: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 5,
    height: 105,
    justifyContent: "center",
    marginVertical: 10,
    overflow: "hidden",
    width: 105,
    marginRight: 10,
    borderColor:"#CCC",
    borderWidth:1
  },
  image: {
    height: "100%",
    width: "100%",
  },
  Btn: {
    alignSelf: "flex-end",
    height: 45,
    justifyContent: "center",
    borderRadius: 200,
    padding: 5,
    paddingLeft: 15,
    paddingRight: 15,
    // marginTop: 10,
    backgroundColor: "#4285f4",
    elevation: 0.5
  },
  BtnView: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 15,
  },
  inputView: {
    borderColor: "#ccc",
    borderRadius: 5,
    borderWidth: 1,
    height: 80,
    marginRight: 15,
    padding: 5
  }
});

export default styles;
