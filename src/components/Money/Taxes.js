import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, ListItem, CheckBox, Body } from 'native-base';
import { MaterialIcons } from "@expo/vector-icons";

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
          ${(parseFloat(move.gst_hst || 0) + parseFloat(move.pst || 0)).toFixed(2)}
        </Text>
      </View>

      {/*Gray line*/}
      <View style={styles.grayLine} />

      {/** Amount */}
      <View>
        <ListItem onPress={!isComplete && permissions.can_edit_my_moves ? onChangeTextHandler.bind(this, !move.gst_hst_checked, "tax_gst_checked") : null}>
          <CheckBox checked={move.gst_hst_checked} />
          <Body>
            <Text>GST</Text>
          </Body>
        </ListItem>
        <ListItem onPress={!isComplete && permissions.can_edit_my_moves ? onChangeTextHandler.bind(this, !move.pst_checked, "tax_pst_checked") : null}>
          <CheckBox checked={move.pst_checked} />
          <Body>
            <Text>PST</Text>
          </Body>
        </ListItem>
      </View>
    </View>
  )
};

var styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  titleAndIcon: {
    flexDirection: 'row',
    alignItems: 'baseline'
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: 'bold',
  },
  icon: {
    color: 'gray',
    paddingBottom: 2
  },
  amount: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  grayLine: {
    borderBottomColor: "gray",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 5
  },
  input: {
    width: '99%',
    height: 55,
    borderRadius: 5,
    backgroundColor: '#ffffff'
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'gray'
  },
})
