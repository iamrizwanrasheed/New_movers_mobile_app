import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Body } from 'native-base';

export default class WhenSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      when: props.when,
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.when != this.props.when) {
      this.setState({
        when: nextProps.when,
      });
    }
  }

  render() {
    const { when } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: 'column' }}>
        {when && when.details && when.details.estimation_time ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text style={styles.label}>Estimation time</Text>
            <Text style={styles.text}>{when.details.estimation_time}</Text>
          </View>
        ) : null}

        {when && when.date && when.time ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Date and Time</Text>
            <Text style={styles.text}>
              {when.date} 
{' '}
{when.time}
            </Text>
          </View>
        ) : null}

        {when && when.details && when.details.time_range ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Range</Text>
            <Text style={styles.text}>{when.details.time_range}</Text>
          </View>
        ) : null}

        {when && when.note ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Notes</Text>
            <Text style={styles.text}>{when.note}</Text>
          </View>
        ) : null}
      </View>
    );
  }
}

var styles = StyleSheet.create({
  label: {
    flex: 1,
    color: 'gray',
    fontSize: 14,
  },
  text: {
    flex: 2,
    textAlign: 'right',
    fontSize: 14,
  },
});
