import React from "react";
import { Label } from "native-base";
import { Dropdown } from "@anasmasood94/react-native-material-dropdown";
import { useDispatch, useSelector } from "react-redux";
import { TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { filterLead, searchLead } from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const LeadFilter = () => {
  const { estimator, quote, salesFlag, estimatorIds, lead } = useSelector(
    state => state.headerReducer
  );

  const dispatch = useDispatch();

  function onChangeEstimator(text) {
    dispatch(filterLead({ name: "estimator", value: text }));
    dispatch(filterLead({ name: "quote", value: true }));
    dispatch(
      searchLead({
        lead,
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
        lead,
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
          value={estimator || ""}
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

      <View style={{ flex: 1, justifyContent: "center", paddingLeft: 15 }}>
        <TouchableOpacity
          onPress={() => onChangeCheckBox("quote", !quote)}
          style={{
            justifyContent: "center"
          }}
        >
          <View
            style={{
              flexDirection: "row"
            }}
          >
            <FontAwesome5
              name={quote ? "check-square" : "square"}
              size={20}
              color={quote ? "#4285f4" : "#888"}
              style={{ paddingTop: 5 }}
              solid={quote}
            />

            <Label
              numberOfLines={1}
              style={{
                ...styles.labelCheckbox,
                paddingLeft: 5
              }}
            >
              QUOTES
            </Label>
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1, justifyContent: "center" }}>
        <TouchableOpacity
          onPress={() => onChangeCheckBox("salesFlag", !salesFlag)}
          style={{
            justifyContent: "center"
          }}
        >
          <View
            style={{
              flexDirection: "row"
            }}
          >
            <FontAwesome5
              name="flag"
              size={20}
              color={salesFlag ? "#4285f4" : "#888"}
              style={{ paddingTop: 5 }}
            />

            <Label
              numberOfLines={1}
              style={{
                ...styles.labelCheckbox,
                paddingLeft: 5
              }}
            >
              SALES FLAG
            </Label>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LeadFilter;
