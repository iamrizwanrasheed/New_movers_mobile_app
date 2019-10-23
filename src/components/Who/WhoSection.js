import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, Body } from 'native-base';

export default class WhoSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      who: props.who,
      permissions: props.permissions
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.who != this.props.who ||
      nextProps.permissions != this.props.permissions) {
      this.setState({
        who: nextProps.who,
        permissions: nextProps.permissions
      });
    }
  }

  render() {
    const { who, permissions } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: 'column', paddingBottom: 8 }}>
        {who && who.name && permissions.can_view_customer_contact ? (
          <View
            style={{
              flexDirection: 'row',
            }}
          >
            <Text style={styles.label}>Customer</Text>
            <Text style={styles.text}>{who.name}</Text>
          </View>
        ) : null}

        {who && who.home_phone && permissions.can_view_customer_contact ? (
          <View
            style={{
              flexDirection: 'row',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Home Phone</Text>
            <Text style={styles.text}>{who.home_phone}</Text>
          </View>
        ) : null}

        {who && who.cell_phone && permissions.can_view_customer_contact ? (
          <View
            style={{
              flexDirection: 'row',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Cell Phone</Text>
            <Text style={styles.text}>{who.cell_phone}</Text>
          </View>
        ) : null}

        {who && who.work_phone && permissions.can_view_customer_contact ? (
          <View
            style={{
              flexDirection: 'row',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Work Phone</Text>
            <Text style={styles.text}>{who.work_phone}</Text>
          </View>
        ) : null}

        {who && who.email && permissions.can_view_customer_contact ? (
          <View
            style={{
              flexDirection: 'row',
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
    color: 'gray',
    fontSize: 14,
    width: 80,
  },
  text: {
    flex: 1,
    textAlign: 'left',
    marginLeft: 8,
    fontSize: 14,
  },
});
