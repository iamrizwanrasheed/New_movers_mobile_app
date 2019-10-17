import React from "react";
import { View, Text, Button } from "native-base";
import { StyleSheet } from 'react-native';
import DateTimePicker from "react-native-modal-datetime-picker";

export default class ButtonTimePicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isEditable: props.isEditable,
      timePickerVisible: false,
      timePickerValue: props.value,
      is24Hour: props.is24Hour,
      title: props.title,
      type: props.type
    };
  }

  _showDateTimePicker = type => {
    this.setState({ timePickerVisible: true });
  };

  _hideDateTimePicker = () => this.setState({ timePickerVisible: false });

  _handleDatePicked = (type, date) => {
    console.log("Date picked", date)
    this.props.handleActionButton(type, date);
    this._hideDateTimePicker();
  };

  componentWillReceiveProps(nextProps) {
    if (
      nextProps.value != this.props.value ||
      nextProps.isEditable != this.props.isEditable
    ) {
      this.setState({
        timePickerValue: nextProps.value,
        isEditable: nextProps.isEditable
      });
    }
  }

  render() {
    const {
      type,
      isEditable,
      timePickerValue,
      title,
      is24Hour,
      timePickerVisible
    } = this.state;
    let today = new Date();
    let date;
    if (timePickerValue) {
      date = today.getFullYear() + '/' + (today.getMonth() + 1) + '/' + today.getDate() + " " + timePickerValue;
    } else {
      date = new Date()
    }

    return (
      <View>
        <Text style={styles.buttonPickerLabel}>{type}</Text>
        <Button
          bordered
          onPress={isEditable ? this._showDateTimePicker : null}
          style={styles.buttonPicker}
        >
          <Text style={styles.buttonPickerPlaceHolder}>
            {timePickerValue ? timePickerValue : title}
          </Text>
        </Button>
        <DateTimePicker
          mode="time"
          is24Hour={is24Hour}
          date={type != "break" ? new Date(date) : new Date("0")}
          isVisible={timePickerVisible}
          onConfirm={this._handleDatePicked.bind(this, type)}
          onCancel={this._hideDateTimePicker}
          datePickerModeAndroid={type == "break" ? "spinner" : "default"}
          hideTitleContainerIOS={true}
        />
      </View>
    );
  }
}

var styles = StyleSheet.create({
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
});
