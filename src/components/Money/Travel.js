import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text } from 'native-base';

export const Travel = props => (
    <View
        style={styles.container}
    >
        <Text style={styles.label}>Travel: {props.travelHours} hr</Text>
        <Text style={styles.label}>Hours: {props.totalHours} hr</Text>
    </View>
);

var styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 15,
    },
    label: {
        fontSize: 11,
        color: 'gray',
    }
});

export default Travel;
