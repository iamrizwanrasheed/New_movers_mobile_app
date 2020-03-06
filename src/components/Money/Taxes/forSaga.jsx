/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text, ListItem, Body } from "native-base";
import { CheckBox } from "react-native-elements";
import { MaterialIcons } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";

import styles from "./stylesNatives";

export default function Taxes({
  move,
  onChangeTextHandler,
  dispatch,
  updateGstTaxChecked,
  updatePstTaxChecked,
  stateData,
  timeout,
  set_timeout,
  isComplete,
  permissions
}) {
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleAndIcon}>
          <MaterialIcons name="account-balance" size={18} style={styles.icon} />
          <Text style={styles.title}>Taxes</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(move.gst_hst || 0) + parseFloat(move.pst || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Amount */}
      <View>
        <ListItem>
          <CheckBox
            onPress={
              !isComplete && permissions.can_edit_my_moves
                ? () =>
                    onChangeTextHandler(
                      timeout,
                      set_timeout,
                      !move.gst_hst_checked,
                      "tax_gst_checked",
                      stateData,
                      updateGstTaxChecked,
                      dispatch
                    )
                : null
            }
            containerStyle={styles.checkbox}
            size={30}
            checkedColor="#4285f4"
            checked={move.gst_hst_checked}
          />
          <Body>
            <Text>
              GST{" "}
              {move.gst_hst_checked
                ? ` ($${round(parseFloat(move.gst_hst || 0), 2)})`
                : ""}
            </Text>
          </Body>
        </ListItem>
        <ListItem>
          <CheckBox
            onPress={
              !isComplete && permissions.can_edit_my_moves
                ? () =>
                    onChangeTextHandler(
                      timeout,
                      set_timeout,
                      !move.pst_checked,
                      "tax_pst_checked",
                      stateData,
                      updatePstTaxChecked,
                      dispatch
                    )
                : null
            }
            containerStyle={styles.checkbox}
            size={30}
            checkedColor="#4285f4"
            checked={move.pst_checked}
          />
          <Body>
            <Text>
              PST{" "}
              {move.pst_checked ? ` ($${round(parseFloat(move.pst), 2)})` : ""}
            </Text>
          </Body>
        </ListItem>
      </View>
    </View>
  );
}
