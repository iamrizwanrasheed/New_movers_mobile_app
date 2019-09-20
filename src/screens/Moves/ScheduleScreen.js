import React, { Component } from 'react';
import {
    StyleSheet,
    RefreshControl
} from 'react-native';
import { View, Container, Content, Body, Text, Button, Icon } from 'native-base'
import WeekView from 'react-native-week-view';
import { withNavigationFocus } from 'react-navigation';

let app = require('../../../app.json');
class ScheduleScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            events: []
        }
    }
    selectedDate = new Date();

    componentDidUpdate(prevProps) {
        if (prevProps.isFocused !== this.props.isFocused) {
            if (this.props.isFocused) {
                console.log("FOCUSED SCHEDULE SCREEN")
                this.props.fetchMyMoves(this.props.navigation.navigate)
            }
        }
    }

    async componentDidMount() {
        this.props.fetchMyMoves(this.props.navigation.navigate)
    }

    static getDerivedStateFromProps(props, state) {
        let events = []
        props.moves.data.forEach((move) => {
            let estimationTimeSplitted = move.estimation_time.split(':')
            let estimationTimeHours = estimationTimeSplitted[0]
            let estimationTimeMinutes = estimationTimeSplitted[1]
            let moveTime = new Date(move.move_time)
            moveTime.setHours(moveTime.getHours() + parseInt(estimationTimeHours))
            moveTime.setMinutes(moveTime.getMinutes() + parseInt(estimationTimeMinutes))

            // Remove timezone from date string
            let startTime = new Date(move.move_time)
            var dTimezone = new Date();
            var offset = dTimezone.getTimezoneOffset() / 60;
            var date = new Date(Date.parse(startTime));
            date.setHours(date.getHours() + offset)
            startTime = date

            let stopTime = moveTime
            var dTimezone = new Date();
            var offset = dTimezone.getTimezoneOffset() / 60;
            var date = new Date(Date.parse(stopTime));
            date.setHours(date.getHours() + offset)
            stopTime = date

            let fullNameSplitted = move.client_name.split(' ')
            fullNameSplitted = fullNameSplitted.length > 1 ? `${fullNameSplitted[0]} ${fullNameSplitted[1][0]}.` : fullNameSplitted[0]
            events.push({
                id: move.id,
                description: `${fullNameSplitted} - \n ${move.cargo_descriptor}`,
                startDate: startTime,
                endDate: stopTime,
                color: move.color,
                move: move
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
                            onEventPress={(event) =>
                                this.props.navigation.navigate('MoveDetail', {
                                    id: event.move.id,
                                    contractName: event.move.contract_name,
                                    color: event.move.color,
                                    clientName: event.move.client_name,
                                    unconfirmed: event.move.unconfirmed,
                                    moveTime: event.move.move_time,
                                    received: event.move.received,
                                    stage: event.move.stage,
                                    subStage: event.move.sub_stage,
                                    isStart: event.move.is_start_app,
                                    isStop: event.move.is_stop_app,
                                    invoiceSent: event.move.invoice_sent,
                                    invoiceAccepted: event.move.invoice_accepted,
                                    payment: event.move.payment,
                                    refresh: () => this.props.fetchMyMoves(this.props.navigation.navigate)
                                })}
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
    headerTitle: (
        <Body>
            <Text
                style={{
                    fontSize: 20,
                    color: 'gray',
                    fontWeight: 'bold',
                    marginLeft: 10,
                    alignSelf: 'flex-start',
                }}
            >
                Schedule
            </Text>
        </Body>),
    headerLeft: (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Button transparent onPress={() => navigation.openDrawer()}>
                <Icon name="md-menu" size={26} style={{ color: 'gray' }} />
            </Button>
        </View>
    ),
    headerRight: (
        <Text style={{ color: '#ccc', fontSize: 12, marginRight: 8, marginTop: 4, alignSelf: 'flex-start' }}>{app.expo.version}</Text>
        //<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        //<Button transparent>
        //<Icon
        //name="ios-notifications-outline"
        // style={{ color: 'gray', fontSize: 26 }}
        ///>
        //</Button>
        //</View>
    ),
});


export default withNavigationFocus(ScheduleScreen);