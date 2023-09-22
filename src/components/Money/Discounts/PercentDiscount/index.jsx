/* eslint-disable radix */
/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text, Picker, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import styles from "./stylesNatives";
import { round } from "../../../../utils/helperFunction";
import { OutlinedTextField } from "rn-material-ui-textfield";
import DropdownField from "../../../Dropdown";
import { Colors } from "../../../../constants/colors";

const CashDiscount = ({
  title,
  amount,
  discount,
  discountType,
  description
}) => (
  <View>
    {/** Header - Move cost and amount */}
    <View style={styles.sectionHeader}>
      <View style={styles.titleAndIcon}>
        <FontAwesome5 name="tag" size={18} style={styles.icon} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.amount}>
        {`-${round(parseFloat(discount || 0), 2)}`}
      </Text>
    </View>

    {/* Gray line */}
    <View style={styles.grayLine} />

    {/** Type and Amount */}

    <View style={styles.sectionContainer}>
      <View style={{ flex: 1, marginRight: 8, paddingTop: 16 }}>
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
                disabled={false}
                // action={text => onChangeDropdown(text)}
              />
        {/* <Text style={styles.label}>TYPE</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            mode="dropdown"
            selectedValue={discountType || "Percent"}
            enabled={false}
            style={styles.input}
          >
            <Item label="Percent" value="Percent" />
            <Item label="Hourly" value="Hourly" />
            <Item label="Flat" value="Flat" />
          </Picker>
        </View> */}
      </View>

      <View style={{ flex: 1, width: "90%", paddingTop: 16 }}>
      <OutlinedTextField
                  label="Amount"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="default"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  // onChangeText={text => onChangeAmount(text)}
                  editable={false}
                  value={amount}	  
                />
        {/* <Text style={styles.label}>AMOUNT</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={amount}
            editable={false}
            // keyboardType="decimal-pad"
          />
        </Item> */}
      </View>
    </View>

    {/** Description */}
    <View style={styles.sectionContainer}>
      <View style={{ flex: 1, width: "90%" }}>
        {/* <Text style={styles.label}>DESCRIPTION</Text> */}
        <OutlinedTextField
                  label="Description"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="default"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  // onChangeText={text => onChangeAmount(text)}
                  editable={false}
                  value={description}	  
                />
        {/* <View style={[styles.pickerWrapper, { paddingLeft: 2 }]}> */}
          {/* <Item regular style={styles.input}> */}
          {/* <Input
            placeholderTextColor="gray"
            defaultValue={description}
            editable={false}
          /> */}
          {/* </Item> */}
        {/* </View> */}
      </View>
    </View>
  </View>
);

export default CashDiscount;
