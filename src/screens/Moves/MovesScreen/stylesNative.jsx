import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  cardTextTime: {
    // color: "#444444",
    fontFamily: "OpenSans-bold",
    fontSize: 14,
    textAlign: "left",
    // paddingLeft: 10,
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
    margin: 5
  },
  textAlert: {
    textAlign: "center",
    fontFamily: "OpenSans-bold",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    color: "#666"
  }
});

export default styles;
