import React from 'react';
import { View, Text } from 'native-base';

export const Payment = props => (
  <View
    style={{
      flexDirection: 'column',
    }}
  >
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
      <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
        $
      {props.money.payment ? props.money.payment : 0.0}
      </Text>
    </View>
    {props.money.payment && props.money.payment != 0 && (
      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={{ fontSize: 13, fontWeight: 'bold' }}>{props.payment.type_payment}</Text>
        <Text style={{ fontSize: 13 }}> payment received by </Text>
        <Text style={{ fontSize: 13, fontWeight: 'bold' }}>{props.payment.receiver}</Text>
      </View>
    )}
  </View >
);

export default Payment;