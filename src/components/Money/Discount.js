import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Picker, Input, Item } from 'native-base';
import { FontAwesome5 } from "@expo/vector-icons";
import { round } from '../../utils/helperFunction';

export const Discount = (props) => {
  const { amount, notes, discountType, discount, permissions, isComplete, onChangeTextHandler } = props;
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="tag" size={18} style={styles.icon} />
          <Text style={styles.title}>Discount</Text>
        </View>
        <Text style={styles.amount}>
          -${round(parseFloat(discount || 0), 2)}
        </Text>
      </View>

      {/*Gray line*/}
      <View style={styles.grayLine} />

      {/** Type and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>TYPE</Text>
          <Picker
            mode='dropdown'
            selectedValue={discountType ? discountType : 'Percent'}
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={(value) => onChangeTextHandler(value, 'type')}
            style={styles.input}>
            <Item label='Percent' value='Percent' />
            <Item label='Hourly' value='Hourly' />
            <Item label='Flat' value='Flat' />
          </Picker>
        </View>

        <View style={{ flex: 1, width: '90%' }}>
          <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={(discountType === 'Percent' ? '%' : '$') + round(parseFloat(amount || 0), 2)}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={(event) => onChangeTextHandler(event.nativeEvent.text, 'amount')}
            />
          </Item>
        </View>
      </View>

      {/** Description */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, width: '90%' }}>
          <Text style={styles.label}>DESCRIPTION</Text>
          <Picker
            mode='dropdown'
            selectedValue={notes ? notes : 'Cash'}
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={(value) => onChangeTextHandler(value, 'notes')}
            style={styles.input}>
            <Item label='Cash' value='Cash' />
            <Item label='Mid Month' value='Mid Month' />
            <Item label='Settlement' value='Settlement' />
          </Picker>
        </View>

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

export default Discount;
