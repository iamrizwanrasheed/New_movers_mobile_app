import { StyleSheet } from "react-native";
import {Colors} from "../../constants/colors";

const styles = StyleSheet.create({
  container: {
    position: "relative",
    marginBottom: 8,
    marginTop: 0,
    flexDirection: "column",
    backgroundColor: "transparent",
  },
  cardWrapper: {
    overflow: "hidden",
    borderRadius: 8,
    backgroundColor: Colors.blue1,
    borderColor: Colors.blue3,
    borderWidth: 1,
    height: "100%",
    margin: 0,
    padding: 0
  },
  modifiedCard: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    margin: 0,
    padding: 0,
    shadowColor: null,
    shadowOffset: null,
    shadowOpacity: null,
    shadowRadius: null,
    elevation: null,
    top: -5,
    left: -2,
    marginRight: -2,

  },
  // Contorls most Collapsed card spacing
  cardHeaderContainer: {
    padding: 0,
    flexDirection: "column",
    backgroundColor: "transparent",
    top: 0,
    height: 66,
    minHeight: 66,
    paddingVertical: 16,
    paddingHorizontal: 16
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  alertContainer: {
    flexDirection: "row-reverse",
    position: "absolute",
    right: 0,
    top: -8,
    justifyContent: "flex-end",
    alignSelf: "flex-end",
    zIndex: 1,
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "600",
    fontFamily: "OpenSans-bold"
  },
  title: {
    flex: 1,
    paddingLeft: 16,
    color: Colors.blue6,
    fontWeight: "600",
    fontSize: 20,
    fontFamily: "OpenSans-bold"
  },
  button: {},
  buttonImage: {
    width: 30,
    height: 25
  },
  body: {
    paddingHorizontal: 8,
    paddingTop: 24,
    paddingBottom: 0,
    borderRadius:0,
    backgroundColor: Colors.white,
    borderColor: Colors.blue2,
    borderTopWidth: 1
  },
  textBold: { 
    fontWeight: "bold",
    color: Colors.blue4,
  },
  cardIcon: { 
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.blue2,
    height: 32,
    maxWidth: 32,
    borderRadius: 4,
  },
  infoWrapper: {
    backgroundColor: Colors.blue1,
    minHeight: 32,
    borderRadius: 4,
    paddingHorizontal: 16,
    // flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});

export default styles;
