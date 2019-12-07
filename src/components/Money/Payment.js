import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text } from 'native-base';
import { round } from '../../utils/helperFunction';

export default function Payment(props) {
  const { money, payment } = props;
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionContainer}>
        <Text style={styles.title}>Payment</Text>
        <Text style={styles.amount}>
          ${round(parseFloat(money.payment || 0), 2)}
        </Text>
      </View>

      {/*Gray line*/}
      <View style={styles.grayLine} />

      {/** Type and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>PAYMENT TYPE</Text>
          <Text style={styles.total}>{payment.type_payment}</Text>
        </View>

        <View style={{ flex: 1, width: '90%' }}>
          <Text style={styles.label}>RECEIVED BY</Text>
          <Text style={styles.total}>{payment.receiver}</Text>
        </View>

        <View style={{ flex: 1, width: '90%' }}>
          <Text style={styles.label}>AMOUNT RECEIVED</Text>
          <Text style={styles.total}>${round(parseFloat(money.payment || 0), 2)}</Text>
        </View>
      </View>
    </View >
  )
};

var styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline'
  },
  titleAndIcon: {
    flexDirection: 'row',
    alignItems: 'baseline'
  },
  title: {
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
  total: {
    marginTop: 12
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