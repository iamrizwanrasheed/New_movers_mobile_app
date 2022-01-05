import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#ffffff",
    borderColor: "#ccc",
    borderRadius: 5,
    overflow: "hidden",
    fontSize: 16
  },
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 10
  },
  sectionContainer: {
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  sectionHeader: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  titleAndIcon: {
    flexDirection: "row",
    alignItems: "baseline"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#666666",
    fontFamily: "OpenSans-bold",
  },
  total: {
    marginTop: 12
    // fontSize: 16
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: "bold"
  },
  icon: {
    color: "gray",
    paddingBottom: 2
  },
  amount: {
    fontSize: 15,
    fontWeight: "bold"
  },
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  buttonPickerLabel: {
    fontSize: 10,
    textAlign: "left",
    textTransform: "capitalize"
  },
  buttonPicker: {
    borderColor: "#bdbdbd",
    height: 45,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center"
  },
  buttonPickerPlaceHolder: {
    color: "black"
  },
  pickerWrapper: {
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: "#ccc",
    overflow: "hidden",
    height: 55,
    backgroundColor: "white"
  }
});

export default styles;
