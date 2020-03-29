import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  cardHeaderText: {
    color: "white",
    fontFamily: "roboto-bold"
  },
  cardList: {
    backgroundColor: "transparent",
    borderWidth: 0,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    borderColor: "transparent",
    shadowColor: null,
    shadowOffset: null,
    shadowOpacity: null,
    shadowRadius: null,
    elevation: null
  },
  cartListContent: {
    paddingTop: 5,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  cardFooterText: {
    fontSize: 14,
    color: "#7a7a7a",
    marginTop: 7
  },
  cardConfirmationText: {
    fontFamily: "roboto-bold",
    fontSize: 14,
    color: "#7a7a7a",
    fontWeight: "bold",
    marginBottom: 7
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
  }
});

export default styles;
