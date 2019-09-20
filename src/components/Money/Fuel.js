import React from 'react';
import {
  View, Text, Item, Input,
} from 'native-base';

export default class Fuel extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isComplete: props.isComplete,
      onChangeTextHandler: props.onChangeTextHandler,
      money: props.money,
      isEditable: props.isEditable
    };
  }

  componentWillReceiveProps(nextProps) {
    if (
      nextProps.isComplete != this.props.isComplete
      || nextProps.money != this.props.money
      || nextProps.isEditable != this.props.isEditable
    ) {
      this.setState({
        isComplete: nextProps.isComplete,
        money: nextProps.money,
        isEditable: nextProps.isEditable
      });
    }
  }

  render() {
    const { isComplete, money, isEditable, onChangeTextHandler } = this.state;
    return (
      <View style={{ flexDirection: 'column' }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: 15,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Fuel</Text>
            <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }}>
              {money.fuel.fuel_type}
            </Text>
          </View>
          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
            $
            {money.fuel.fuel_cost}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text>
$
              {money.fuel.amount}
            </Text>
          </View>
          <Item regular style={{ flex: 1, borderRadius: 5 }}>
            <Input
              placeholder="kilometers"
              placeholderTextColor="gray"
              editable={!isComplete && isEditable}
              defaultValue={`${money.fuel.kilometers || 0} km`}
              onChange={(event) => {
                onChangeTextHandler(event.nativeEvent.text, 'fuel_kilometers');
              }}
            />
          </Item>
        </View>
      </View>
    );
  }
}
