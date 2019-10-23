import React from 'react';
import {
  View, Text, Item, Input, CheckBox,
} from 'native-base';

export default class OtherCost extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isComplete: props.isComplete,
      onChangeTextHandler: props.onChangeTextHandler,
      money: props.money,
      isEdiable: props.isEditable
    };
  }

  componentWillReceiveProps(nextProps) {
    if (
      nextProps.isComplete != this.props.isComplete
      || nextProps.money != this.props.money
      || nextProps.isEdiable != this.props.isEditable
    ) {
      this.setState({
        isComplete: nextProps.isComplete,
        money: nextProps.money,
        isEditable: nextProps.isEditable
      });
    }
  }

  render() {
    const { money, isComplete, isEditable, onChangeTextHandler } = this.state;
    return (
      <View style={{ flexDirection: 'column' }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: 15,
          }}
        >
          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Other Cost</Text>

          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
            $
            {money.other_cost.other_cost ? money.other_cost.other_cost : 0}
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
              defaultValue={money.other_cost.description}
              onChange={(event) => {
                onChangeTextHandler(
                  event.nativeEvent.text,
                  'other_cost_description',
                );
              }}
            />
          </Item>
          <Item regular style={{ flex: 1, borderRadius: 5 }}>
            <Input
              placeholder="Amount"
              placeholderTextColor="gray"
              editable={!isComplete && isEditable}
              defaultValue={`$${money.other_cost.other_cost ? money.other_cost.other_cost : 0}`}
              onChange={(event) => {
                onChangeTextHandler(
                  event.nativeEvent.text,
                  'other_cost_amount',
                );
              }}
            />
          </Item>
        </View>
      </View>
    );
  }
}
