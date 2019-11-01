import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Picker, Input, Item } from 'native-base';
import { MaterialIcons } from "@expo/vector-icons";

export default Taxes = (props) => {
  const { move } = props;
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleAndIcon}>
          <MaterialIcons name="account-balance" size={18} style={styles.icon} />
          <Text style={styles.title}>Taxes</Text>
        </View>
        <Text style={styles.amount}>
          ${parseFloat(move.gst_hst || 0) + parseFloat(move.pst || 0)}
        </Text>
      </View>

      {/*Gray line*/}
      <View style={styles.grayLine} />

      {/** Amount */}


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
