import React, { Component } from 'react';
import {
    StyleSheet,
    Alert,
    RefreshControl
} from 'react-native';
import { View, Container, Content } from 'native-base'
import WeekView from 'react-native-week-view';

export default class ScheduleScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            events: []
        }
    }
    selectedDate = new Date();

    async componentDidMount() {
        this.props.fetchMyMoves(this.props.navigation.navigate)
    }

    static getDerivedStateFromProps(props, state) {
        let events = []
        props.moves.data.forEach((move) => {
            let moveTime = new Date(move.move_time)
            moveTime.setHours(moveTime.getHours() + 1)

            let startTime = new Date(move.move_time).toISOString()
            let stopTime = moveTime.toISOString()
            events.push({
                id: move.id,
                description: `${move.client_name} - \n ${move.cargo_descriptor}`,
                startDate: startTime,
                endDate: stopTime,
                color: move.color,
            })
        })
        return { events }
    }

    render() {
        let { events } = this.state
        return (
            <Container>
                <Content
                    refreshControl={(
                        <RefreshControl
                            refreshing={this.props.moves.isFetching}
                            onRefresh={() => this.props.fetchMyMoves(this.props.navigation.navigate)}
                        />
                    )}
                >
                    <View style={styles.container}>
                        <WeekView
                            events={events}
                            selectedDate={this.selectedDate}
                            numberOfDays={3}
                            onEventPress={(event) => Alert.alert('eventId:' + event.id)}
                            headerStyle={styles.headerStyle}
                            formatDateHeader="MMM D"
                            locale="en"
                        />
                    </View>
                </Content>
            </Container>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        paddingTop: 22,
    },
    headerStyle: {
        backgroundColor: '#4286f4',
    },
});

ScheduleScreen.navigationOptions = ({ navigation }) => ({
    title: 'Schedule',
    headerTintColor: '#000',
    headerStyle: {
        backgroundColor: '#fff',
    },
});
