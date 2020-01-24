import React from "react";
import { View, Button } from "native-base";

import DateTimePicker from "react-native-modal-datetime-picker";

import styles from "./stylesNative";
import { ButtonPickerPlaceHolder } from "./styles";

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

  _showDateTimePicker = () => {
    this.setState({ timePickerVisible: true });
  };

  _hideDateTimePicker = () => this.setState({ timePickerVisible: false });

  _handleDatePicked = (type, date) => {
    const { handleActionButton } = this.props;
    handleActionButton(type, date);
    this._hideDateTimePicker();
  };

  // this is deprecated, test function
  // UNSAFE_componentWillReceiveProps(nextProps) {
  //   if (
  //     nextProps.value !== this.props.value ||
  //     nextProps.isEditable !== this.props.isEditable
  //   ) {
  //     this.setState({
  //       timePickerValue: nextProps.value,
  //       isEditable: nextProps.isEditable
  //     });
  //   }
  // }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (
      nextProps.value !== prevState.value ||
      nextProps.isEditable !== prevState.isEditable
    ) {
      return {
        timePickerValue: nextProps.value,
        isEditable: nextProps.isEditable
      };
    }
    return null;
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
    const today = new Date();
    let date;
    if (timePickerValue) {
      date = `${today.getFullYear()}/${today.getMonth() +
        1}/${today.getDate()} ${timePickerValue}`;
    } else {
      date = new Date();
    }

    return (
      <View>
        <Button
          style={styles.buttonPicker}
          bordered
          onPress={isEditable ? this._showDateTimePicker : null}
        >
          <ButtonPickerPlaceHolder>
            {timePickerValue || title}
          </ButtonPickerPlaceHolder>
        </Button>
        <DateTimePicker
          mode="time"
          is24Hour={is24Hour}
          date={
            type !== "break" || type !== "travel"
              ? new Date(date)
              : new Date("0")
          }
          isVisible={timePickerVisible}
          onConfirm={this._handleDatePicked.bind(this, type)}
          onCancel={this._hideDateTimePicker}
          datePickerModeAndroid={
            type === "break" ||
            type === "travel" ||
            type === "min_total_time" ||
            type === "estimated_work_time"
              ? "spinner"
              : "default"
          }
          hideTitleContainerIOS
        />
      </View>
    );
  }
}
