import React from "react";
import { View, Text, Button } from "native-base";
import DateTimePicker from "react-native-modal-datetime-picker";

export default class FabTimePicker extends React.Component {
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
    console.log("props:", this.props.value);
    console.log("nexprops:", nextProps.value);
    if (nextProps.value != this.props.value) {
      this.setState({ timePickerValue: nextProps.value });
    }
  }

  render() {
    const { type, timePickerValue, title, timePickerVisible } = this.state;
    return (
      <View>
        <Fab
          active={false}
          direction="up"
          containerStyle={{}}
          style={{ backgroundColor: actionColor }}
          position="bottomRight"
          onPress={this.handleActionButton.bind(this, actionName)}
        >
          <FontAwesome name={actionIcon} />
        </Fab>
        <Button bordered dark onPress={this._showDateTimePicker}>
          <Text>{timePickerValue ? timePickerValue : title}</Text>{" "}
        </Button>
        <DateTimePicker
          mode="time"
          is24Hour={false}
          isVisible={timePickerVisible}
          onConfirm={this._handleDatePicked.bind(this, type)}
          onCancel={this._hideDateTimePicker}
        />
      </View>
    );
  }
}
