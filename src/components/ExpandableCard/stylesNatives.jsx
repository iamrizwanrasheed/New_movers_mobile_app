import { StyleSheet } from "react-native";

var styles = StyleSheet.create({
  container: {
    position: "relative",
    marginBottom: 8,
    marginTop: 8,
    flexDirection: "column",
    backgroundColor: "transparent"
  },
  cardWrapper: {
    overflow: "hidden",
    borderRadius: 8,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    // borderWidth: StyleSheet.hairlineWidth,
    borderWidth: 1,
    height: "100%",
    marginLeft: 0,
    marginRight: 0
  },
  modifiedCard: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderRadius: 8,
    marginTop: 0,
    marginBottom: 0,
    marginRight: 0,
    marginLeft: 0,
    padding: 0,
    shadowColor: null,
    shadowOffset: null,
    shadowOpacity: null,
    shadowRadius: null,
    elevation: null
  },
  cardHeaderContainer: {
    padding: 16,
    flexDirection: "column",
    paddingTop: 24,
    paddingBottom: 24,
    backgroundColor: "transparent",
    top: -1
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
    // paddingBottom: 8,
  },
  alertContainer: {
    flexDirection: "row-reverse",
    position: "absolute",
    right: 0,
    top: -8,
    justifyContent: "flex-end",
    alignSelf: "flex-end",
    zIndex: 1
  },
  title: {
    flex: 1,
    marginLeft: 8,
    color: "#444",
    fontWeight: "bold",
    fontSize: 16
  },
  button: {},
  buttonImage: {
    width: 30,
    height: 25
  },
  body: {
    padding: 16,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: "#eee",
    borderColor: "#ccc",
    borderTopWidth: 1
  }
});

export default styles;
