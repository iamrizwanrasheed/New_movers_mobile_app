import React from 'react';
import { View, Text } from 'native-base';
import { recalculateAllCosts } from '../../utils/screens/Moves/MoveDetailHelper';

export default class Taxes extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      taxesCost: props.totalTaxes,
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.totalTaxes != this.props.totalTaxes) {
      this.setState({
        taxesCost: nextProps.totalTaxes,
      });
    }
  }

  render() {
    const { taxesCost } = this.state;
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingTop: 5,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Taxes</Text>
          <Text style={{ fontSize: 11, color: 'gray', marginLeft: 5 }} />
        </View>
        <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
$
          {taxesCost}
                </Text>
      </View>
    );
  }
}
