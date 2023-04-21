import { StyleSheet } from "react-native";
import {Colors} from "../../constants/colors";

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    marginBottom: 8
  },
  dropdown: {
    height: 56,
    borderColor: Colors.formoutline,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    color: Colors.formoutline,
    left: 8,
    top: -8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 16,
    paddingHorizontal: 2,
  },
  placeholderStyle: {
    fontSize: 16,
    color: Colors.formplaceholder
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  activeLabel: {
    backgroundColor: Colors.white,
    fontSize: 12,
    zIndex: 9999,
  },
  focusedLabel: {
    color: Colors.blue4,
    fontSize: 12,
    backgroundColor: Colors.white,
    zIndex: 9999,
    
    
  },
});

export default styles;
