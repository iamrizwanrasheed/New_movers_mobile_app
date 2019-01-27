import React from 'react';
import { View, Text } from 'native-base';
import { getSymbol } from '../../utils/helperFunction';

export const MoveCost = props => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Move cost</Text>
        <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }}>
          $
          {props.money.move_cost.hourly_rate}
/
          {getSymbol(props.money.move_cost.cost_type)}
        </Text>
      </View>
    <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
        $
        {props.money.move_cost.move_cost}
      </Text>
  </View>
);

export default MoveCost;
