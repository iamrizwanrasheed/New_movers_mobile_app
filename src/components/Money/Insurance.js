import React from 'react';
import { View, Text } from 'native-base';

export const Insurance = props => (
  <View
    style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: 15,
    }}
    >
    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
      <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Insurance</Text>
      <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }}>
        {props.money.insurance.amount}$
        {' '}
        {props.money.insurance.insurance_type}
        {' '}
        &#183;
        {' '}
        {props.money.insurance.valuation}
      </Text>
    </View>
    <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
        $
      {props.money.insurance.insurance_cost}
    </Text>
  </View>
);

export default Insurance;
