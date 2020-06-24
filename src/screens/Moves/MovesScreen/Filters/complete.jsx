import React, { useState } from "react";
import { View } from "react-native";
import { Label, CheckBox } from "native-base";
import { Dropdown } from "react-native-material-dropdown";

import styles from "./stylesNative";

const CompleteFilter = () => {
  const [value, changeValue] = useState("1");
  const [unpaid, changeUnpaid] = useState(false);
  const [accountingFlag, changeAccountingFlag] = useState(false);
  const [supportFlag, changeSupportFlag] = useState(false);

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
            value={value}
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

        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            REVIEW STATUS
          </Label>
          <Dropdown
            value={value}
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
            onChangeText={text => changeValue(text)}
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
              onPress={() => changeUnpaid(!unpaid)}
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
              onPress={() => changeAccountingFlag(!accountingFlag)}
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
              onPress={() => changeSupportFlag(!supportFlag)}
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
