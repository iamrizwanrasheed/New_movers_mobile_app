import { StyleSheet } from "react-native";

const GREY_COLOR = "#E9EDF0";
const ROW_HEIGHT = 40;
export const CONTENT_OFFSET = 16;

const styles = StyleSheet.create({
  container: {
    paddingTop: 16
  },
  timeRow: {
    flex: 0,
    height: ROW_HEIGHT
  },
  timeLabelLine: {
    height: 1,
    backgroundColor: GREY_COLOR,
    position: "absolute",
    right: 0,
    left: 0
  },
  event: {
    flex: 1,
    overflow: "hidden",
    borderColor: GREY_COLOR,
    borderLeftWidth: 1
  },
  events: {
    position: "absolute",
    flexDirection: "row",
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: "transparent"
  },
  containerModal: {
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  },
  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#ffffff",
    borderColor: "#ccc",
    borderRadius: 5,
    overflow: "hidden",
    fontSize: 16
  },
  contentInput: {
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: "#ccc",
    overflow: "hidden",
    height: 55,
    backgroundColor: "white"
  },
  buttonPicker: {
    height: 55,
    // backgroundColor: "#ffffff",
    borderColor: "transparent",
    borderRadius: 5,
    overflow: "hidden",
    fontSize: 16,
    // textAlign: "center",
    // alignItems: "center"
    justifyContent: "center"
  },
  textPicker: { fontSize: 16, marginLeft: 5 },
  textDescription: {
    color: "#000",
    marginLeft: 5,
    fontSize: 13,
    width:100
  }
});

export default styles;
