import React from 'react';
import { View, Text } from 'native-base';
import { getSymbol } from '../../utils/helperFunction';

export const Discount = (props) => {
  const {
    amount, notes, discountType, discount,
  } = props;
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 10,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'baseline',
        }}
      >
        <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Discount</Text>
        <Text style={{ fontSize: 11, color: 'gray', marginLeft: 5 }}>
          {amount}
          {getSymbol(discountType)}
          {' '}
of Move Cost -
          {' '}
          {discount.notes}
          {' '}
discount
                </Text>
      </View>
      <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
        -$
        {discount}
      </Text>
    </View>
  );
};

export default Discount;
