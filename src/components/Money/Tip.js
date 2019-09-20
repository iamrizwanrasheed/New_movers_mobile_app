import React from 'react';
import { View, Text, Item, Input } from 'native-base';

export default class Tip extends React.Component {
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
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <Text style={{ fontWeight: 'bold', fontSize: 13 }}>Tip</Text>
            <Text style={{ fontSize: 13, color: 'gray', marginLeft: 5 }} />
          </View>
          <Text style={{ fontWeight: 'bold', fontSize: 13 }}>
            $
          {money.tip.tip_cost}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            margin: 5,
          }}
        >
          <Item regular style={{ flex: 1, borderRadius: 5 }}>
            <Input
              placeholder="Amount"
              placeholderTextColor="gray"
              editable={!isComplete && isEditable}
              defaultValue={`$${money.tip.tip_cost ? money.tip.tip_cost : 0}`}
              onChange={(event) => {
                onChangeTextHandler(event.nativeEvent.text, 'tip_cost');
              }}
            />
          </Item>
        </View>
      </View>
    )
  }
}