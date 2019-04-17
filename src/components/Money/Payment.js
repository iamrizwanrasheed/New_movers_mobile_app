import React from 'react';
import { View, Text } from 'native-base';

export const Payment = props => (
  <View
    style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: 15,
    }}
  >
    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
      <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Payment</Text>
      <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }}>
        Deposit: $
        {props.money.desposit ? props.money.desposit : 0}
        {' '}
        &#183; Due: $
        {props.balanceDue ? props.balanceDue : 0}
      </Text>
    </View>
  </View>
);

export default Payment;
