import React, { useState } from "react";
import { CheckBox, Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { useDispatch } from "react-redux";
import { View } from "react-native";

import { filterLead } from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const LeadFilter = () => {
  const [estimatorValue, changeEstimatorValue] = useState("1");
  const [boxQuote, changeBoxQuote] = useState(false);
  const [boxSalesFlag, changeBoxSalesFlag] = useState(false);

  const dispatch = useDispatch();

  function onChangeEstimator(text) {
    changeEstimatorValue(text);
    changeBoxQuote(true);
    dispatch(filterLead({ name: "estimator", value: text }));
    dispatch(filterLead({ name: "quotes", value: true }));
  }

  function onChangeCheckBox(name, value) {
    if (name === "quote") {
      changeBoxQuote(value);
    } else if (name === "salesflag") {
      changeBoxSalesFlag(value);
    }

    dispatch(filterLead({ name, value }));
  }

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
          value={estimatorValue}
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
          onChangeText={text => onChangeEstimator(text)}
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
            onPress={() => onChangeCheckBox("quote", !boxQuote)}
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
            onPress={() => onChangeCheckBox("salesflag", !boxSalesFlag)}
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
