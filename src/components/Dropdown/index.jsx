import { Dropdown } from 'react-native-element-dropdown';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import styles from "./stylesNatives";
import {Colors} from "../../constants/colors";


const DropdownField = (props) => {
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const renderLabel = () => {
    if (value || isFocus) {
      return (

          <Text style={[styles.label, isFocus && styles.focusedLabel, value && styles.activeLabel ]}>
            {props.label}
          </Text>

      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {renderLabel()}
      <Dropdown
        mode="default"
        style={[styles.dropdown, isFocus && { borderColor: Colors.formhighlight, borderWidth: 2 }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={props.data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? props.label : '...'}
        searchPlaceholder="Search..."
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValue(item.value);
          setIsFocus(false);
          props.action(item?.value);
        }}
        dropdownPosition = "auto"
        autoScroll={false}
        {...props}
      />
    </View>
  );
};

export default DropdownField;