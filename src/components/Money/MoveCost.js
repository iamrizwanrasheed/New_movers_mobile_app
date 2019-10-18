import React from 'react';
import { View, Text, Header, Title, Item, Input, Radio, ListItem, Body, Button, Picker } from 'native-base';
import { StyleSheet } from 'react-native'
import ButtonTimePicker from "../ButtonTimePicker";
import HoursMove from './HoursMove';
import Modal from "react-native-modal";
import { FontAwesome5 } from "@expo/vector-icons";

class MoveCost extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      selectedMoveCostType: props.money.move_cost.cost_type ? props.money.move_cost.cost_type : 'Hourly',
      moveCostAmount: props.money.move_cost.hourly_rate
    }
  }

  static getDerivedStateFromProps(props, state) {
    if (props.money.move_cost.cost_type != state.selectedMoveCostType) {
      return {
        money: props.money
      }
    }
  }

  onValueChange = (value) => {
    this.props.onChangeTextHandler(value, 'move_cost_type')
  }

  render() {
    const { money, permissions, when, actionName, handleActionButton, onChangeTextHandler } = this.props
    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <FontAwesome5 name="cash-register" size={18} style={{ color: 'gray', paddingBottom: 2 }} />
            <Text style={{ marginLeft: 5, fontSize: 15 }}>Move Cost</Text>
          </View>
          <Text style={{ fontSize: 15 }}>
            $
            {money.move_cost.move_cost}
          </Text>
        </View>

        {/*Gray line*/}
        <View style={{ borderBottomColor: "gray", borderBottomWidth: 1, marginTop: 5, marginBottom: 5 }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          <View>
            <Text style={{ fontSize: 12 }}>TYPE</Text>
            <Picker
              mode='dropdown'
              selectedValue={this.props.money.move_cost.cost_type}
              onValueChange={this.onValueChange.bind(this)}
              style={{ width: 130 }}>
              <Item label='Hourly' value='Hourly' />
              <Item label='Flat' value='Flat' />
            </Picker>
          </View>

          <View>
            <Text style={{ fontSize: 12 }}>AMOUNT</Text>
            <Item regular style={{ borderRadius: 5, width: 110 }}>
              <Input
                placeholderTextColor="gray"
                value={'$' + this.state.moveCostAmount}
                onChange={(event) => {
                  onChangeTextHandler(event.nativeEvent.text, 'tip_cost');
                }}
              />
            </Item>
          </View>

          <View>
            <Text style={{ fontSize: 12 }}>ESTIMATED TIME</Text>
            <Text>{when.details.estimation_time}</Text>
          </View>
        </View>


        {/*Time pickers*/}
        {/* <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            margin: 5
          }}
        >
          <ButtonTimePicker
            title={"Start"}
            type={"start"}
            isEditable={
              (actionName == "start" ||
                actionName == "stop" ||
                actionName == "sendInvoice" ||
                actionName == "submit") &&
                permissions.can_edit_my_moves
                ? true
                : false
            }
            is24Hour={false}
            value={money.start_time}
            handleActionButton={handleActionButton}
          />
    
          <ButtonTimePicker
            title={"Stop"}
            type={"stop"}
            isEditable={
              (actionName == "start" ||
                actionName == "stop" ||
                actionName == 'sendInvoice' ||
                actionName == "submit") &&
                permissions.can_edit_my_moves &&
                money.start_time
                ? true
                : false
            }
            is24Hour={false}
            value={money.stop_time}
            handleActionButton={handleActionButton}
          />
    
          <ButtonTimePicker
            title={"Break"}
            type={"break"}
            isEditable={
              (actionName == "start" ||
                actionName == "stop" ||
                actionName == 'sendInvoice' ||
                actionName == "submit") &&
                permissions.can_edit_my_moves
                ? true
                : false
            }
            is24Hour={true}
            value={money.move_cost.breaks}
            handleActionButton={handleActionButton}
          />
        </View> 
    
        Total hours in move cost including travel and break time
        {move &&
          money &&
          money.move_cost.travel != '' &&
          money.move_cost.travel != 0 ? (
            <HoursMove
              data={money.move_cost} />
          ) : null}  */}
      </View>

    )
  }
}

var styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 0,
    marginTop: -8
  },
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8,
  },
  buttonPickerLabel: {
    fontSize: 10,
    textAlign: 'left',
    textTransform: 'capitalize'
  },
  buttonPicker: {
    borderColor: "#bdbdbd",
    width: 95,
    height: 45,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPickerPlaceHolder: {
    color: "black"
  }
})

export default MoveCost;
