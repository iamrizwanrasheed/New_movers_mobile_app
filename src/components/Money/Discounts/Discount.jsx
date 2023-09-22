/* eslint-disable radix */
/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { View, Text, Picker, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { OutlinedTextField } from "rn-material-ui-textfield";
import DropdownField from "../../Dropdown";
import { Colors } from "../../../constants/colors";
import { round } from "../../../utils/helperFunction";
import styles from "./stylesNatives";

const Discount = ({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  handleOnChangeTextHandler
}) => {
  const [state_amount, set_state_amount] = useState(
    discountType === "Percent"
      ? parseInt(amount) || 0
      : round(parseFloat(amount || 0), 2)
  );

  useEffect(() => {
    set_state_amount(
      discountType === "Percent"
        ? parseInt(amount) || 0
        : round(parseFloat(amount || 0), 2)
    );
  }, [amount, discountType, discount]);

  function onChangeAmount(value) {
    const cleanValue = value.substring(1);
    set_state_amount(cleanValue);
  }

  function onBlurAmount() {
    const value =
      discountType === "Percent"
        ? parseInt(state_amount)
        : round(parseFloat(state_amount || 0), 2);

    handleOnChangeTextHandler(value, "amount");
    set_state_amount(value);
  }

  function onChangeDropdown(value) {
    handleOnChangeTextHandler(value, "type");

    set_state_amount(
      value === "Percent"
        ? parseInt(state_amount)
        : round(parseFloat(state_amount || 0), 2)
    );
  }


  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="tag" size={18} style={styles.icon} />
          <Text style={styles.title}>Discount</Text>
        </View>
        <Text style={styles.amount}>
          -${round(parseFloat(discount || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Type and Amount */}

      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>TYPE</Text> */}
          {/* <View style={styles.pickerWrapper}> */}
          <DropdownField
                label="TYPE"
                value={
                  discountType || "Percent"
                }
                data={[
                  {
                    label:"Percent", value:"Percent"
                  },
                  {
                    label:"Hourly", value:"Hourly"
                  },
                  {
                    label:"Flat", value:"Flat"
                  }
                ]}
                disable={!isComplete && permissions.can_edit_my_moves}
                action={text => onChangeDropdown(text)}
              />
            {/* <Picker
              mode="dropdown"
              selectedValue={discountType || "Percent"}
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value => onChangeDropdown(value)}
              style={styles.input}
            >
              <Item label="Percent" value="Percent" />
              <Item label="Hourly" value="Hourly" />
              <Item label="Flat" value="Flat" />
            </Picker> */}
          {/* </View> */}
        </View>

        <View style={{ flex: 1, width: "90%", paddingTop: 16 }}>
        <OutlinedTextField
                  label="Amount"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="number-pad"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeAmount(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={(discountType === "Percent" ? "%" : "$") + state_amount}	
                  onBlur={onBlurAmount}  
                />
          {/* <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={
                (discountType === "Percent" ? "%" : "$") + state_amount
              }
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeAmount(event.nativeEvent.text)}
              onBlur={() => onBlurMount()}
              keyboardType="decimal-pad"
            />
          </Item> */}
        </View>
      </View>

      {/** Description */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, width: "90%" }}>
        <DropdownField
                label="Description"
                value={
                  notes || "Cash"
                }
                data={[
                  {
                    label:"Cash", value:"Cash"
                  },
                  {
                    label:"Mid Month", value:"Mid Month"
                  },
                  {
                    label:"Settlement", value:"Settlement"
                  }
                ]}
                disable={!isComplete && permissions.can_edit_my_moves}
                action={text => handleOnChangeTextHandler(text, "notes")}
              />
          {/* <Text style={styles.label}>DESCRIPTION</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              mode="dropdown"
              selectedValue={notes || "Cash"}
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value => handleOnChangeTextHandler(value, "notes")}
              style={styles.input}
            >
              <Item label="Cash" value="Cash" />
              <Item label="Mid Month" value="Mid Month" />
              <Item label="Settlement" value="Settlement" />
            </Picker>
          </View> */}
        </View>
      </View>
    </View>
  );
};

export default Discount;
