import React from 'react';
import Expo from 'expo';
import {Body, Button, Text, View} from "native-base";
import {
    Container,
    Icon,
    Content,
    Card,
    CardItem,
} from 'native-base';
import {
    StyleSheet,
    Image,
    TouchableOpacity,
    RefreshControl,
    Platform,
    StatusBar,
    AsyncStorage
} from 'react-native';
import {
    getFormattedDate,
    getCommaSeparatedValues,
} from '../../utils/helperFunction';

let app = require('../../../app.json');

export default class StatementScreen extends React.Component {
    constructor() {
        super();
        this.state = {};
    }


    render() {
        const {navigate} = this.props.navigation;
        return (
            <Container style={{ backgroundColor: "#fff" }}>
                <StatusBar barStyle="default" />
                <Content padder>







                </Content>
            </Container>


        )
    }


}



StatementScreen.navigationOptions = ({ navigation }) => ({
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
                    Statement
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
    ),
});
