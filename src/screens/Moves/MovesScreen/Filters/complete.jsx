import React, { useState } from "react";
import { CheckBox, Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { useDispatch } from "react-redux";
import { View } from "react-native";

import { filterComplete } from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const CompleteFilter = () => {
  const [flagValue, changeFlagValue] = useState("");
  const [reviewValue, changeReviewValue] = useState("");
  const [unpaid, changeUnpaid] = useState(false);
  const [accountingFlag, changeAccountingFlag] = useState(false);
  const [supportFlag, changeSupportFlag] = useState(false);

  const dispatch = useDispatch();

  function onChange(name, value) {
    if (name === "flag") {
      changeFlagValue(value);
    } else if (name === "review") {
      changeReviewValue(value);
    } else if (name === "unpaid") {
      changeUnpaid(value);
    } else if (name === "accoutingflag") {
      changeAccountingFlag(value);
    } else if (name === "supportflag") {
      changeSupportFlag(value);
    }

    dispatch(filterComplete({ name, value }));
  }

  return (
    <View style={styles.containerComplete}>
      <View
        style={{
          flex: 1,
          flexDirection: "row"
        }}
      >
        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            FLAG
          </Label>
          <Dropdown
            value={flagValue}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Flag"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={[
              {
                value: "accounting",
                label: "Accounting"
              },
              {
                value: "operations",
                label: "Operations"
              },
              {
                value: "sales",
                label: "Sales"
              },
              {
                value: "support",
                label: "Support"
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
            onChangeText={text => onChange("flag", text)}
          />
        </View>

        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            REVIEW STATUS
          </Label>
          <Dropdown
            value={reviewValue}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Status"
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
            onChangeText={text => onChange("review", text)}
          />
        </View>
      </View>

      <View style={{ flex: 0.5, flexDirection: "row" }}>
        <View style={{ flex: 0.7 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center"
            }}
          >
            <CheckBox
              checked={unpaid}
              onPress={() => onChange("unpaid", !unpaid)}
              style={{
                borderColor: unpaid ? "#4285f4" : "#888",
                backgroundColor: unpaid ? "#4285f4" : "#fff",
                borderWidth: 2,
                borderRadius: 5
              }}
              color="#4285f4"
            />
            <Label numberOfLines={1} style={styles.labelCheckbox}>
              Unpaid
            </Label>
          </View>
        </View>

        <View style={{ flex: 1.05 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <CheckBox
              checked={accountingFlag}
              onPress={() => onChange("accoutingflag", !accountingFlag)}
              style={{
                borderColor: accountingFlag ? "#4285f4" : "#888",
                backgroundColor: accountingFlag ? "#4285f4" : "#fff",
                borderWidth: 2,
                borderRadius: 5
              }}
              color="#4285f4"
            />
            <Label numberOfLines={1} style={styles.labelCheckbox}>
              Accounting Flag
            </Label>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <CheckBox
              checked={supportFlag}
              onPress={() => onChange("supportflag", !supportFlag)}
              style={{
                borderColor: supportFlag ? "#4285f4" : "#888",
                backgroundColor: supportFlag ? "#4285f4" : "#fff",
                borderWidth: 2,
                borderRadius: 5
              }}
              color="#4285f4"
            />
            <Label numberOfLines={1} style={styles.labelCheckbox}>
              Support Flag
            </Label>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CompleteFilter;
