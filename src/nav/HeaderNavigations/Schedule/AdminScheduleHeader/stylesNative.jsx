import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  mainHeader: {
    marginLeft: -16,
    flexWrap: "nowrap",
    flexDirection: "row"
  },
  mainTitle: {
    fontSize: 20,
    color: "gray",
    fontWeight: "bold",
    alignSelf: "flex-start"
  },
  mdMenuContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  iconColor: {
    color: "#aaa"
  },
  iconDown: {
    justifyContent: "center",
    marginLeft: 10
  },
  contentTitle: {
    flex: 6,
    justifyContent: "center",
    alignItems: "flex-start"
  },
  contentMainTitleAndIcon: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-start"
  },
  driverTitle: {
    marginTop: -5,
    fontSize: 14,
    color: "#aaa",
    alignSelf: "flex-start"
  }
});

export default styles;
