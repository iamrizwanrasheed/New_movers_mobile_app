import React from "react";
import { View, Text, Button } from "native-base";
import DateTimePicker from "react-native-modal-datetime-picker";

export default class ButtonTimePicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isComplete: props.isComplete,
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
    this.props.handleActionButton(type, date);
    this._hideDateTimePicker();
  };

  componentWillReceiveProps(nextProps) {
    if (
      nextProps.value != this.props.value ||
      nextProps.isComplete != this.props.isComplete
    ) {
      this.setState({
        timePickerValue: nextProps.value,
        isComplete: nextProps.isComplete
      });
    }
  }

  render() {
    const {
      type,
      isComplete,
      timePickerValue,
      title,
      is24Hour,
      timePickerVisible
    } = this.state;
    return (
      <View>
        <Button
          bordered
          onPress={!isComplete ? this._showDateTimePicker : null}
          style={{ borderColor: "#bdbdbd" }}
        >
          <Text style={{ color: "black" }}>
            {timePickerValue ? timePickerValue : title}
          </Text>
        </Button>
        <DateTimePicker
          mode="time"
          is24Hour={is24Hour}
          isVisible={timePickerVisible}
          onConfirm={this._handleDatePicked.bind(this, type)}
          onCancel={this._hideDateTimePicker}
        />
      </View>
    );
  }
}
