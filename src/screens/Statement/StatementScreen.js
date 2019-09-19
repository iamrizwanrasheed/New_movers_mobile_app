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
const _data = [
    {
        name: 'Name',
        my_share: '00000.00',
        received: '00000.00',
        owed_to_me: '00000.00',
        date: '31/12/19',
        note: 'These are example notes about a transaction if there are any notes'
    },
    {
        name: 'Carol B',
        my_share: '283.32',
        received: '947.34',
        owed_to_me: '-5008.39',
        date: '17/9/19',
    },
    {
        name: 'Stepan B',
        my_share: '443.83',
        received: null,
        owed_to_me: '-4344.37',
        date: '13/9/19',
    },
    {
        name: 'George B',
        my_share: '1243.20',
        received: '5938.23',
        owed_to_me: '-4788.20',
        date: '1/9/19',
    },
    {
        name: 'From Community',
        my_share: null,
        received: '9483.23',
        owed_to_me: '00.00',
        date: '31/8/19',
        note: 'Paid out August 31'
    },
    {
        name: 'Michael G',
        my_share: '847.48',
        received: null,
        owed_to_me: '9483.23',
        date: '27/8/19',
    },
    {
        name: 'Ian M',
        my_share: '387.39',
        received: '1298.56',
        owed_to_me: '8635.75',
        date: '26/9/19',
    },
    {
        name: 'Sheryl I',
        my_share: '624.23',
        received: null,
        owed_to_me: '7724.58',
        date: '22/9/19',
    },
];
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
            <Container style={{backgroundColor: "#ffffff"}}>
                <StatusBar barStyle="default"/>
                <Content
                    refreshControl={(
                        <RefreshControl refreshing={this.props.statement.isFetching}
                                        onRefresh={() => this.props.fetchStatement(navigate)}/>
                    )}
                >
                    <StatementTable data={_data} loading={this.props.statement.isFetching}/>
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
