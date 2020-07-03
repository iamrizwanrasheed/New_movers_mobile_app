import React from "react";
import { CheckBox, Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { useDispatch, useSelector } from "react-redux";
import { View } from "react-native";

import { filterLead, searchLead } from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const LeadFilter = () => {
  const {
    estimator,
    quote,
    salesFlag,
    estimatorIds,
    headerInput
  } = useSelector(state => state.headerReducer);

  const dispatch = useDispatch();

  function onChangeEstimator(text) {
    dispatch(filterLead({ name: "estimator", value: text }));
    dispatch(filterLead({ name: "quote", value: true }));
    dispatch(
      searchLead({
        headerInput,
        estimator,
        quote: true,
        salesFlag
      })
    );
  }

  function onChangeCheckBox(name, value) {
    dispatch(filterLead({ name, value }));
    dispatch(
      searchLead({
        headerInput,
        estimator: name === "quote" ? estimator : value,
        quote: name === "quote" ? value : quote,
        salesFlag
      })
    );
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
          value={estimator}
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
          data={
            Array.isArray(estimatorIds)
              ? estimatorIds?.map(id => ({
                  value: id,
                  label: id
                }))
              : []
          }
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
            checked={quote}
            onPress={() => onChangeCheckBox("quote", !quote)}
            style={{
              alignSelf: "center",
              borderColor: quote ? "#4285f4" : "#888",
              backgroundColor: quote ? "#4285f4" : "#fff",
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
            checked={salesFlag}
            onPress={() => onChangeCheckBox("salesFlag", !salesFlag)}
            style={{
              alignSelf: "center",
              borderColor: salesFlag ? "#4285f4" : "#888",
              backgroundColor: salesFlag ? "#4285f4" : "#fff",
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
