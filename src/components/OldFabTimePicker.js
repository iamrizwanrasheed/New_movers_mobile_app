import React from "react";
import { View, Fab } from "native-base";
import { FontAwesome } from "@expo/vector-icons";
import DateTimePicker from "react-native-modal-datetime-picker";

export default class FabTimePicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      timePickerVisible: false,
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

  UNSAFE_componentWillReceiveProps(nextProps) {
    if (nextProps.type !== this.props.type) {
      this.setState({ type: nextProps.type });
    }
  }

  render() {
    const { type, timePickerVisible } = this.state;
    return (
      <View>
        <Fab
          active={false}
          direction="up"
          containerStyle={{}}
          style={{ backgroundColor: this.props.backgroundColor }}
          position="bottomRight"
          onPress={this._showDateTimePicker}
        >
          <FontAwesome name={this.props.icon} />
        </Fab>
        <DateTimePicker
          mode="time"
          date={new Date()}
          is24Hour={false}
          isVisible={timePickerVisible}
          onConfirm={this._handleDatePicked.bind(this, type)}
          onCancel={this._hideDateTimePicker}
        />
      </View>
    );
  }
}
