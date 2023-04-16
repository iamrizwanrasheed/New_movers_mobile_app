import { StyleSheet } from "react-native";
import {Colors} from '../../../../constants/colors.js';

const styles = StyleSheet.create({
  containerLead: {
    backgroundColor: "#eee",
    width: "100%",
    padding: 10,
    flexDirection: "row"
  },
  containerBooked: {
    backgroundColor: Colors.blue6,
    width: "100%",
    padding: 10,
    height: 200
  },
  containerComplete: {
    backgroundColor: "#eee",
    width: "100%",
    padding: 10,
    height: 180
  },
  labelDropdown: {
    paddingLeft: 5,
    color: "#666666",
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16
  },
  labelCheckbox: {
    paddingLeft: 15,
    color: "#888",
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "OpenSans-bold",
    width: "100%",
    alignSelf: "center"
  },
  containerStyleDropDown: {
    width: "100%",
    paddingLeft: 5,
    height: 56.2,
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#cccccc"
  }
});

export default styles;
