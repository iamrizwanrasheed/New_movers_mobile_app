import React from "react";
import { View, Text, Button } from "native-base";
import DateTimePicker from "react-native-modal-datetime-picker";

export default class TimePicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      timePickerVisible: false,
      timePickerValue: props.value,
      title: props.title,
      type: props.type
    };
  }

  _showDateTimePicker = type => {
    this.setState({ timePickerVisible: true });
  };

  _hideDateTimePicker = () => this.setState({ timePickerVisible: false });

  _handleDatePicked = (type, date) => {
    this.props._handleDatePicked(type, date);
    this._hideDateTimePicker();
  };

  componentWillReceiveProps(nextProps) {
    if (nextProps.value != this.props.value) {
      this.setState({ timePickerValue: nextProps.value });
    }
  }

  render() {
    const { title, type, timePickerValue, timePickerVisible } = this.state;
    return (
      <View>
        <Button bordered dark onPress={this._showDateTimePicker}>
          <Text>{timePickerValue ? timePickerValue : title}</Text>
        </Button>
        <DateTimePicker
          mode="time"
          isVisible={timePickerVisible}
          onConfirm={this._handleDatePicked.bind(this, type)}
          onCancel={this._hideDateTimePicker}
        />
      </View>
    );
  }
}
