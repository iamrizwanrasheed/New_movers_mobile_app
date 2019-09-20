import React from 'react';
import {
  View, Text, Item, Input,
} from 'native-base';

export default class Packing extends React.Component {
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
          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Packing</Text>

          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
            $
            {money.packing_supplies.total_packing
              ? money.packing_supplies.total_packing
              : 0}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            margin: 5,
          }}
        >
          <Item regular style={{ flex: 2, borderRadius: 5, marginRight: 4 }}>
            <Input
              placeholder="Description"
              placeholderTextColor="gray"
              editable={!isComplete && isEditable}
              defaultValue={
                money.packing_supplies.packing_details
                  ? money.packing_supplies.packing_details
                  : ''
              }
              onChange={(event) => {
                onChangeTextHandler(
                  event.nativeEvent.text,
                  'packing_description',
                );
              }}
            />
          </Item>
          <Item regular style={{ flex: 1, borderRadius: 5 }}>
            <Input
              placeholder="Amount"
              placeholderTextColor="gray"
              editable={!isComplete && isEditable}
              style={{ width: 95 }}
              defaultValue={`$${
                money.packing_supplies.other ? money.packing_supplies.other : 0
              }`}
              onChange={(event) => {
                onChangeTextHandler(event.nativeEvent.text, 'packing_amount');
              }}
            />
          </Item>
        </View>
      </View>
    );
  }
}
