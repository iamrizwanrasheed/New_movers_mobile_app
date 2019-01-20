import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Body } from 'native-base';

export default class WhoSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      who: props.who,
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.who != this.props.who) {
      this.setState({
        who: nextProps.who,
      });
    }
  }

  render() {
    const { who } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: 'column' }}>
        {/* Discount 1 section */}
        {who && who.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text style={styles.label}>Customer</Text>
            <Text style={styles.text}>{who.name}</Text>
          </View>
        ) : null}

        {who && who.home_phone ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Home Phone</Text>
            <Text style={styles.text}>{who.home_phone}</Text>
          </View>
        ) : null}

        {who && who.cell_phone ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Cell Phone</Text>
            <Text style={styles.text}>{who.cell_phone}</Text>
          </View>
        ) : null}

        {who && who.work_phone ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Work Phone</Text>
            <Text style={styles.text}>{who.work_phone}</Text>
          </View>
        ) : null}

        {who && who.email ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Email</Text>
            <Text style={styles.text}>{who.email}</Text>
          </View>
        ) : null}

        {who && who.move_type ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Move Type</Text>
            <Text style={styles.text}>{who.move_type}</Text>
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
