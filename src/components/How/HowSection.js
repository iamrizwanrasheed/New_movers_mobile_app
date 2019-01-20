import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text } from 'native-base';

export default class HowSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      how: props.how,
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.how != this.props.how) {
      this.setState({
        how: nextProps.how,
      });
    }
  }

  render() {
    const { how } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: 'column' }}>
        {how && how.truck && how.truck.truck && how.truck.truck.description ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text style={styles.label}>Truck</Text>
            <Text style={styles.text}>{how.truck.truck.description}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.truck && how.truck.truck.size ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Truck Size</Text>
            <Text style={styles.text}>{how.truck.truck.size}</Text>
          </View>
        ) : null}

        {how && how.equipment_note ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Notes</Text>
            <Text style={styles.text}>{how.equipment_note}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.number_man_id ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Movers</Text>
            <Text style={styles.text}>{how.truck.number_man_id}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.user && how.truck.user.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Driver</Text>
            <Text style={styles.text}>{how.truck.user.name}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.mover2 && how.truck.mover2.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Helper 1</Text>
            <Text style={styles.text}>{how.truck.mover2.name}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.mover3 && how.truck.mover3.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Helper 2</Text>
            <Text style={styles.text}>{how.truck.mover3.name}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.mover4 && how.truck.mover4.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Helper 3</Text>
            <Text style={styles.text}>{how.truck.mover4.name}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.mover5 && how.truck.mover5.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Helper 4</Text>
            <Text style={styles.text}>{how.truck.mover5.name}</Text>
          </View>
        ) : null}

        {how && how.truck && how.truck.mover6 && how.truck.mover6.name ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <Text style={styles.label}>Helper 5</Text>
            <Text style={styles.text}>{how.truck.mover6.name}</Text>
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
