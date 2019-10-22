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
    return null;
  }

  onValueChange = (value) => {
    this.props.onChangeTextHandler(value, 'move_cost_type')
  }

  render() {
    const { money, move, permissions, when, actionName, handleActionButton, onChangeTextHandler } = this.props
    return (
      <View>
        {/** Header - Move cost and amount */}
        <View style={styles.sectionContainer}>
          <View style={styles.titleAndIcon}>
            <FontAwesome5 name="cash-register" size={18} style={styles.icon} />
            <Text style={styles.title}>Move Cost</Text>
          </View>
          <Text style={styles.amount}>
            $
            {money.move_cost.move_cost}
          </Text>
        </View>

        {/*Gray line*/}
        <View style={styles.grayLine} />

        {/** Type, Amount and Estimated Time */}
        <View style={styles.sectionContainer}>
          <View>
            <Text style={styles.label}>TYPE</Text>
            <Picker
              mode='dropdown'
              selectedValue={this.props.money.move_cost.cost_type}
              onValueChange={this.onValueChange.bind(this)}
              style={styles.inputWidth}>
              <Item label='Hourly' value='Hourly' />
              <Item label='Flat' value='Flat' />
            </Picker>
          </View>

          <View>
            <Text style={styles.label}>AMOUNT</Text>
            <Item regular style={styles.inputWidth}>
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
            <Text style={styles.label}>ESTIMATED TIME</Text>
            <Text style={styles.total}>{when.details.estimation_time}</Text>
          </View>
        </View>

        {/** Start, Stop and Work time */}
        <View style={styles.sectionContainer}>
          <View>
            <Text style={styles.label}>START</Text>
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
          </View>

          <View>
            <Text style={styles.label}>STOP</Text>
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
          </View>

          <View>
            <Text style={styles.label}>WORK TIME           </Text>
            <Text style={styles.total}>{money.move_cost.hours}</Text>
          </View>
        </View>



        {/*Total hours in move cost including travel and break time
        { money &&
          money.move_cost.travel != '' &&
          money.move_cost.travel != 0 ? (
            <HoursMove
              data={money.move_cost} />
          ) : null}*/}
      </View>

    )
  }
}

var styles = StyleSheet.create({
  inputWidth: { 
    width: 115,
    borderRadius: 5
  },
  grayLine: {
    borderBottomColor: "gray", 
    borderBottomWidth: 1, 
    marginTop: 5, 
    marginBottom: 5
  },
  sectionContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  titleAndIcon: {
    flexDirection: 'row',
    alignItems: 'baseline'
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'gray'
  },
  total: {
    marginTop: 12
  },
  title: {
    marginLeft: 5,
    fontSize: 15
  },
  icon: {
    color: 'gray',
    paddingBottom: 2
  },
  amount: {
    fontSize: 15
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
