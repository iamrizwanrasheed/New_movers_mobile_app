import React from "react";
import { StyleSheet } from "react-native";
import { View, Text, ListItem, Body } from "native-base";
import { CheckBox } from "react-native-elements";
import { MaterialIcons } from "@expo/vector-icons";
import { round } from '../../utils/helperFunction';

export default function Taxes(props) {
  const { move, onChangeTextHandler, isComplete, permissions } = props;
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleAndIcon}>
          <MaterialIcons name="account-balance" size={18} style={styles.icon} />
          <Text style={styles.title}>Taxes</Text>
        </View>
        <Text style={styles.amount}>
          $
          {round(parseFloat(move.gst_hst || 0) + parseFloat(move.pst || 0), 2)}
        </Text>
      </View>

      {/*Gray line*/}
      <View style={styles.grayLine} />

      {/** Amount */}
      <View>
        <ListItem>
          <CheckBox
            onPress={
              !isComplete && permissions.can_edit_my_moves
                ? onChangeTextHandler.bind(
                    this,
                    !move.gst_hst_checked,
                    "tax_gst_checked"
                  )
                : null
            }
            containerStyle={styles.checkbox}
            size={30}
            checkedColor="#4285f4"
            checked={move.gst_hst_checked}
          />
          <Body>
            <Text>GST {move.gst_hst_checked ? ` ($${round(parseFloat(move.gst_hst || 0), 2)})` : '' }</Text>
          </Body>
        </ListItem>
        <ListItem>
          <CheckBox
            onPress={
              !isComplete && permissions.can_edit_my_moves
                ? onChangeTextHandler.bind(
                    this,
                    !move.pst_checked,
                    "tax_pst_checked"
                  )
                : null
            }
            containerStyle={styles.checkbox}
            size={30}
            checkedColor="#4285f4"
            checked={move.pst_checked}
          />
          <Body>
            <Text>PST {move.pst_checked ? ` ($${round(parseFloat(move.pst), 2)})` : '' }</Text>
          </Body>
        </ListItem>
      </View>
    </View>
  );
}

var styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  titleAndIcon: {
    flexDirection: "row",
    alignItems: "baseline"
  },
  checkbox: {
    backgroundColor: "transparent",
    padding: 0,
    margin: 0
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: "bold"
  },
  icon: {
    color: "gray",
    paddingBottom: 2
  },
  amount: {
    fontSize: 15,
    fontWeight: "bold"
  },
  grayLine: {
    borderBottomColor: "gray",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 5
  },
  input: {
    width: "99%",
    height: 55,
    borderRadius: 5,
    backgroundColor: "#ffffff"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  }
});
