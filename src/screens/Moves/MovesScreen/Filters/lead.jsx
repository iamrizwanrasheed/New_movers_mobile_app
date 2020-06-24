import React, { useState } from "react";
import { View } from "react-native";
import { Label, CheckBox } from "native-base";
import { Dropdown } from "react-native-material-dropdown";

import styles from "./stylesNative";

const LeadFilter = () => {
  const [value, changeValue] = useState("1");
  const [boxQuote, changeBoxQuote] = useState(false);
  const [boxSalesFlag, changeBoxSalesFlag] = useState(false);

  return (
    <View style={styles.containerLead}>
      <View style={{ flex: 1 }}>
        <Label
          numberOfLines={1}
          style={{
            paddingLeft: 5,
            color: "#666666",
            fontSize: 12,
            fontWeight: "600",
            fontFamily: "OpenSans-bold",
            width: "100%",
            marginBottom: 3,
            minHeight: 16
          }}
        >
          ESTIMATOR
        </Label>
        <Dropdown
          value={value}
          fontSize={14}
          activeLineWidth={0}
          lineWidth={0}
          placeholder="Estimator"
          placeholderStyle={{
            color: "#cccccc",
            fontFamily: "OpenSans-bold",
            fontSize: 14
          }}
          textColor="#444444"
          data={[
            {
              value: "1",
              label: "Test1"
            },
            {
              value: "2",
              label: "Test2"
            }
          ]}
          inputContainerStyle={{ paddingLeft: 7 }}
          labelHeight={15}
          pickerStyle={{
            borderBottomColor: "transparent",
            paddingLeft: 8,
            borderWidth: 0
          }}
          dropdownOffset={{ top: 0, left: 20 }}
          containerStyle={styles.containerStyleDropDown}
          onChangeText={text => changeValue(text)}
        />
      </View>
      <View style={{ flex: 1, marginLeft: 15 }}>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center"
          }}
        >
          <CheckBox
            checked={boxQuote}
            onPress={() => changeBoxQuote(!boxQuote)}
            style={{
              alignSelf: "center",
              borderColor: boxQuote ? "#4285f4" : "#888",
              backgroundColor: boxQuote ? "#4285f4" : "#fff",
              borderWidth: 2,
              borderRadius: 5,
              marginTop: 10
            }}
            color="#4285f4"
          />
          <Label numberOfLines={1} style={styles.labelCheckbox}>
            Quotes
          </Label>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <CheckBox
            checked={boxSalesFlag}
            onPress={() => changeBoxSalesFlag(!boxSalesFlag)}
            style={{
              alignSelf: "center",
              borderColor: boxSalesFlag ? "#4285f4" : "#888",
              backgroundColor: boxSalesFlag ? "#4285f4" : "#fff",
              borderWidth: 2,
              borderRadius: 5,
              marginTop: 10
            }}
            color="#4285f4"
          />
          <Label numberOfLines={1} style={styles.labelCheckbox}>
            Sales Flag
          </Label>
        </View>
      </View>
    </View>
  );
};

export default LeadFilter;
