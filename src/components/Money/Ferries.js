import React from 'react';
import { View, Text } from 'native-base';

export const Ferries = props => (
  <View
    style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 15,
      }}
    >
    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Ferries</Text>
        <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }} />
      </View>
    <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
        $
        {props.money.ferries.ferry_cost}
      </Text>
  </View>
);

export default Ferries;
