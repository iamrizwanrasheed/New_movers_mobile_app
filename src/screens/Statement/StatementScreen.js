import React from 'react';
import Expo from 'expo';
import * as Font from "expo-font";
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
import StatementTable from '../../components/Statement/StatementTable'

let app = require('../../../app.json');

export default class StatementScreen extends React.Component {
    constructor() {
        super();
        this.state = {
            fontLoaded: false,
        }
    }

    async componentWillMount() {
        await Font.loadAsync({
            'roboto-regular': require('../../assets/fonts/Roboto-Regular.ttf'),
            'roboto-bold': require('../../assets/fonts/Roboto-Bold.ttf'),
        });
        this.setState({fontLoaded: true});
    }

    async componentDidMount() {
        const {navigate} = this.props.navigation;
        this.props.fetchStatement(navigate);
    }

    render() {
        const {navigate} = this.props.navigation;
        let {data} = this.state;
        return (
            <Container style={{backgroundColor: "#fff"}}>
                <StatusBar barStyle="default"/>
                <Content
                    refreshControl={(
                        <RefreshControl refreshing={this.props.statement.isFetching}
                                        onRefresh={() => this.props.fetchStatement(navigate)}/>
                    )}
                >
                    <StatementTable data={[]} loading={this.props.statement.isFetching}/>
                </Content>
            </Container>
        )
    }
}

const styles = StyleSheet.create({
    headerTitleBody: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    headerTitleBodyImage: {
        width: 22,
        height: 22,
        alignSelf: 'center'
    },
    headerTitleBodyText: {
        fontSize: 18,
        color: 'gray',
        marginLeft: 5,
        alignSelf: 'center',
    },
    headerLeftContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    headerLeftContainerIcon: {
        color: 'gray'
    },
    headerRightText: {
        color: '#ccc',
        fontSize: 12,
        marginRight: 8,
        marginTop: 4,
        alignSelf: 'flex-start'
    }
});


StatementScreen.navigationOptions = ({navigation}) => ({
    headerTitle: (
        <Body style={styles.headerTitleBody}>
            <Image style={styles.headerTitleBodyImage} source={require("../../images/Icon.png")}/>
            <Text style={styles.headerTitleBodyText}>Statement</Text>
        </Body>
    ),
    headerLeft: (
        <View style={styles.headerLeftContainer}>
            <Button transparent onPress={() => navigation.openDrawer()}>
                <Icon name="md-menu" size={26} style={styles.headerLeftContainerIcon}/>
            </Button>
        </View>
    ),
    headerRight: (
        <Text style={styles.headerRightText}>{app.expo.version}</Text>
    ),
});
