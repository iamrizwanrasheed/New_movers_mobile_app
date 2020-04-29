import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  headerTitleBody: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  headerTitleBodyImage: {
    width: 22,
    height: 22,
    alignSelf: "center"
  },
  headerTitleBodyText: {
    fontSize: 20,
    color: "gray",
    fontWeight: "bold",
    // fontSize: 18,
    // color: "gray",
    marginLeft: 5,
    alignSelf: "center"
  },
  headerLeftContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  headerLeftContainerIcon: {
    color: "gray"
  },
  headerRightText: {
    color: "#ccc",
    fontSize: 12,
    marginRight: 8,
    marginTop: 4,
    alignSelf: "flex-start"
  }
});

export default styles;
