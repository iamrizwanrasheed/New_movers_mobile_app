import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Picker, Input, Item } from 'native-base';
import { FontAwesome5 } from "@expo/vector-icons";
import { getSymbol } from '../../utils/helperFunction';

export const Discount = (props) => {
  const { amount, notes, discountType, discount, permissions, isComplete } = props;
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="tag" size={18} style={styles.icon} />
          <Text style={styles.title}>Discount</Text>
        </View>
        <Text style={styles.amount}>
          -${discount}
        </Text>
      </View>

      {/*Gray line*/}
      <View style={styles.grayLine} />

      {/** Type and Amount */}
      <View style={styles.sectionContainer}>
        <View>
          <Text style={styles.label}>TYPE</Text>
          <Picker
            mode='dropdown'
            selectedValue={discountType ? discountType : 'Percent'}
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={(value) => onChangeTextHandler(value, 'discount_type')}
            style={styles.input}>
            <Item label='Percent' value='Percent' />
            <Item label='Hourly' value='Hourly' />
            <Item label='Flat' value='Flat' />
          </Picker>
        </View>

        <View>
          <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={'$' + amount}
              style={styles.input}
              editable={!isComplete && permissions.can_edit_my_moves}
            onChange={(event) => onChangeTextHandler(event.nativeEvent.text, 'discount_amount')}
            />
          </Item>
        </View>
      </View>

      {/** Description */}
      <View style={styles.sectionContainer}>
        <View>
          <Text style={styles.label}>DESCRIPTION</Text>
          <Picker
            mode='dropdown'
            selectedValue={notes ? notes : 'Cash'}
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={(value) => onChangeTextHandler(value, 'discount_description')}
            style={styles.fullInput}>
            <Item label='Percent' value='Cash' />
            <Item label='Mid Month' value='MidMonth' />
            <Item label='Settlement' value='Settlement' />
          </Picker>
        </View>

      </View>
    </View>
    //     <View
    //       style={{
    //         flexDirection: 'row',
    //         justifyContent: 'space-between',
    //         paddingTop: 15,
    //       }}
    //     >
    //       <View
    //         style={{
    //           flexDirection: 'row',
    //           alignItems: 'baseline',
    //         }}
    //       >
    //         <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Discount</Text>
    //         <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }}>
    //           {amount}
    //           {getSymbol(discountType)}
    //           {' '}
    // of Move Cost -
    //           {' '}
    //           {discount.notes}
    //           {' '}
    // discount
    //         </Text>
    //       </View>
    //       <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
    //         -$
    //         {discount}
    //       </Text>
    //     </View>
  );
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
    fontSize: 15
  },
  icon: {
    color: 'gray',
    paddingBottom: 2
  },
  amount: {
    fontSize: 15
  },
  grayLine: {
    borderBottomColor: "gray",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 5
  },
  input: {
    width: 172,
    height: 55,
    borderRadius: 5,
    backgroundColor: '#ffffff'
  },
  fullInput: {
    width: 350,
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
