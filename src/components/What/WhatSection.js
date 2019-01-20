import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Body } from 'native-base';

export default class WhatSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      what: props.what,
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.what != this.props.what) {
      this.setState({
        what: nextProps.what,
      });
    }
  }

  render() {
    const { what } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: 'column' }}>
        {what && what.cargo_type ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text style={styles.label}>Cargo Type</Text>
            <Text style={styles.text}>{what.cargo_type}</Text>
          </View>
        ) : null}

        {what && what.descriptor ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Descriptor</Text>
            <Text style={styles.text}>{what.descriptor}</Text>
          </View>
        ) : null}

        {what && what.cargo_room ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>#Rooms</Text>
            <Text style={styles.text}>{what.cargo_room}</Text>
          </View>
        ) : null}

        {what && what.cargo_weight ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Weight</Text>
            <Text style={styles.text}>{what.cargo_weight}</Text>
          </View>
        ) : null}

        {what && what.cargo_cubic ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Volume</Text>
            <Text style={styles.text}>{what.cargo_cubic}</Text>
          </View>
        ) : null}

        {what && what.cargo_note ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Notes</Text>
            <Text style={styles.text}>{what.cargo_note}</Text>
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
