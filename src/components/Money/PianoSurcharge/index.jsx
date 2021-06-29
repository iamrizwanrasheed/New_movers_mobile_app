/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { View, Text, Label } from "native-base";

import { round } from "../../../utils/helperFunction";
import styles from "./stylesNative";
import { Dropdown } from "@anasmasood94/react-native-material-dropdown";

const PianoSurcharge = ({
  isComplete,
  money,
  onChangeTextHandler,
  permissions,
  timeout,
  set_timeout,
  stateData,
  updateCharges,
  updatePianoSurchargeCostAmount,
  pianoSurchargeAmountList,
  pianoSurchargeDescriptionList
}) => {
  const [amount, setAmount] = useState(money.piano_surcharge?.amount);
  const [description, setDescription] = useState(money.piano_surcharge?.description);

  useEffect(() => {
    setAmount(money.piano_surcharge?.amount);
    setDescription(money.piano_surcharge?.description);
  }, [money.piano_surcharge]);

  function onChangeAmount(value) {
    setAmount(value)
    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "piano_surcharge_amount",
      stateData,
      updatePianoSurchargeCostAmount
    );
  }

  function onChangeDescription(value) {
    setDescription(value)
    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "piano_surcharge_description",
      stateData,
      updatePianoSurchargeCostAmount
    );
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome name="plus" size={18} style={styles.icon} />
          <Text style={styles.title}>Piano Surcharge</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.surcharge.surcharge || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Description and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginRight: 5 }}>
          <Label numberOfLines={1} style={styles.lablenew}>
            { amount ? "AMOUNT" : null }
          </Label>
          <Dropdown
            value={amount || ""}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Amount"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={pianoSurchargeAmountList}
            inputContainerStyle={{ paddingLeft: 7 }}
            labelHeight={15}
            pickerStyle={{
              borderBottomColor: "transparent",
              paddingLeft: 8,
              borderWidth: 0
            }}
            dropdownOffset={{ top: 0, left: 20 }}
            containerStyle={{
              width: "100%",
              paddingLeft: 5,
              height: 56.2,
              backgroundColor: "white",
              borderWidth: 1,
              borderRadius: 4,
              borderColor: "#cccccc"
            }}
            onChangeText={onChangeAmount}
          />
        </View>

        <View style={{ flex: 1, marginRight: 5 }}>
          <Label numberOfLines={1} style={styles.lablenew}>
            { description ? "DESCRIPTION" : null}
          </Label>
          <Dropdown
            value={description || ""}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Description"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={pianoSurchargeDescriptionList}
            inputContainerStyle={{ paddingLeft: 7 }}
            labelHeight={15}
            pickerStyle={{
              borderBottomColor: "transparent",
              paddingLeft: 8,
              borderWidth: 0
            }}
            dropdownOffset={{ top: 0, left: 20 }}
            containerStyle={{
              width: "100%",
              paddingLeft: 5,
              height: 56.2,
              backgroundColor: "white",
              borderWidth: 1,
              borderRadius: 4,
              borderColor: "#cccccc"
            }}
            onChangeText={onChangeDescription}
          />
        </View>
      </View>
    </View>
  );
};

export default PianoSurcharge;
