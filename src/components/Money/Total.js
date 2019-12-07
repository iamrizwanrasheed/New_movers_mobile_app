import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Item, Input } from 'native-base';
import { round } from '../../utils/helperFunction';

export default function Total(props) {
  const { move, money, isComplete, permissions } = props;
  return (
    <View>
      {/*Gray line*/}
      <View style={styles.grayLine} />
      <View style={styles.grayLine} />

      {/** Type and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>DEPOSIT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`$${round(parseFloat(money.desposit || 0), 2)}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={(event) => props.onChangeTextHandler(event.nativeEvent.text, 'deposit')}
            />
          </Item>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>BALANCE DUE</Text>
          <Text style={styles.total}>${round(parseFloat(move.balance_due || 0), 2)}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>TOTAL COST</Text>
          <Text style={styles.total}>${round(parseFloat(move.total_cost || 0), 2)}</Text>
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
    width: '90%',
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