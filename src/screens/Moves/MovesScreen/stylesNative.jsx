import { StyleSheet, Dimensions } from "react-native";

const windowWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  cardTextTime: {
    // color: "#444444",
    fontFamily: "OpenSans-bold",
    fontSize: 14,
    textAlign: "left",
    // paddingLeft: 10,
    marginLeft: -2,
    fontWeight: "600",
    color: "#666",
    textTransform: "uppercase"
  },
  cardTextName: {
    color: "#444444",
    fontFamily: "OpenSans-bold",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "left"
  },
  cardFooterText: {
    fontSize: 14,
    color: "#7a7a7a",
    marginTop: 7
  },
  cardConfirmationText: {
    fontFamily: "OpenSans-bold",
    fontSize: 14,
    color: "#444",
    fontWeight: "bold",
    height: 24
  },
  cardBasicInfo: {
    color: "black",
    fontFamily: "roboto-regular"
  },
  cardCollaborators: {
    color: "#444",
    fontFamily: "roboto-regular"
  },
  cardItemIOS: {
    // borderRadius: 8,
    padding: 2,
    marginLeft: -1,
    marginRight: -1,
    top: -1
  },
  cardItemAndroid: {
    height: 40,
    padding: 2,
    marginLeft: -1,
    marginRight: -1,
    top: -1
  },
  todayDividerText: {
    color: "gray",
    fontSize: 12,
    alignSelf: "center"
  },
  contentAlert: {
    borderRadius: 50,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 10,
    paddingRight: 10,
    margin: 5,
    marginLeft:0
  },
  confirmContainer: {
    backgroundColor: "#e74c3c",
    borderRadius: 50,
    paddingLeft: 10,
    paddingRight: 12,
    height: 24,
    borderWidth: 2,
    borderColor:"#e74c3c",
    justifyContent: 'center',
    textAlign: 'center',
    paddingLeft: 30,
    margin:5,
    marginLeft:0
  },
  textAlert: {
    textAlign: "center",
    fontFamily: "OpenSans-bold",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    color: "#666"
  },
  confirmAlert:{
    fontFamily: "OpenSans-bold",
    fontSize: 12,
    fontWeight: "600",
    color: "#fff"
  },
  alertContainer: {
    borderRadius: 14,
    backgroundColor: "white",
    borderWidth: 2,
    height: 30,
    paddingLeft: 12,
    paddingRight: 12,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center'
  },
  cardNameContainer: {
    // display: "flex",
    flexDirection: "row",
    // justifyContent: "space-between",
    // alignItems: "center",
    // color: "#444444",
    // fontFamily: "OpenSans-bold",
    // fontSize: 16,
    width: windowWidth - 20
  },
  crewNames: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    marginLeft: 40,
    width: "50%"
  }
});

export default styles;
