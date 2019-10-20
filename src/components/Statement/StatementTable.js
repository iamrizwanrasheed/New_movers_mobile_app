import React from 'react';
import {Text, View} from "native-base";
import * as Font from "expo-font";
import {StyleSheet, FlatList} from "react-native";

const styles = StyleSheet.create({
    header: {
        width: '100%',
        height: 50,
        paddingVertical: 15,
        paddingHorizontal: 20,
        backgroundColor: '#eeeeee',
        borderBottomWidth: 1,
        borderColor: '#cccccc',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    headerText: {
        color: '#444444',
        fontWeight: 'bold',
        fontSize: 11,
        overflow: 'hidden'
    },
    blockSmall: {
        width: '23%'
    },
    block: {
        width: '27%'
    },
    greyBoldText: {
        color: '#444444',
        fontWeight: 'bold',
        fontSize: 12,
        overflow: 'hidden'
    },
    textCenter: {
        textAlign: 'center'
    },
    textRight: {
        textAlign: 'right'
    },
    dataView: {
        marginTop: 15,
        textAlign: 'center'
    },
    dataText: {
        textAlign: 'center',
        fontSize: 16,
        color: 'grey'
    },
    dataContainer: {
        width: '100%',
        paddingHorizontal: 10
    },
    dataSubContainer: {
        paddingHorizontal: 10,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderColor: '#cccccc',
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    },
    dataTopView: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    dataBottomView: {
        width: '100%'
    },
    blockAlignment: {
        flex: 1,
        flexDirection: 'column'
    },
    greyText: {
        color: '#444444',
        fontSize: 12,
        overflow: 'hidden'
    },
    notesText: {
        fontSize: 12,
        color: 'gray'
    }
});

export default class StatementTable extends React.Component {
    constructor(props) {
        super(props);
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

    renderItem(item) {
        return <View style={styles.dataContainer}>
            <View style={styles.dataSubContainer}>
                <View style={styles.dataTopView}>
                    <View style={styles.blockSmall}>
                        <View style={styles.blockAlignment}>
                            <Text style={styles.greyBoldText} numberOfLines={1}>
                                {item.name || 'Name'}
                            </Text>
                            <Text style={styles.greyText} numberOfLines={1}>
                                {item.date || 'Date'}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.blockSmall}>
                        <Text style={styles.greyText} numberOfLines={1}>
                            {(item.my_share && ('$' + item.my_share)) || ''}
                        </Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.greyText, styles.textCenter]} numberOfLines={1}>
                            {(item.received && ('$' + item.received)) || ''}
                        </Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.greyBoldText, styles.textRight]} numberOfLines={1}>
                            {(item.payment_cash && ('$' + item.payment_cash)) || ''}
                        </Text>
                    </View>
                </View>
                {item.note && <View style={styles.dataBottomView}>
                    <Text style={styles.notesText}>
                        {item.note || ''}
                    </Text>
                </View>}
            </View>
        </View>
    }

    render() {
        const {data, loading} = this.props;
        return (
            <View>
                <View style={styles.header}>
                    <View style={styles.blockSmall}>
                        <Text style={styles.headerText}>EVENT</Text>
                    </View>
                    <View style={styles.blockSmall}>
                        <Text style={styles.headerText}>MY SHARE</Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.headerText, styles.textCenter]}>RECEIVED</Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.headerText, styles.textRight]}>OWED TO ME</Text>
                    </View>
                </View>
                {!loading && (data && (data.length > 0)) && <FlatList
                    data={data}
                    renderItem={({item}) => this.renderItem(item)}
                    keyExtractor={item => item.date}
                />}
                {!loading && (!data || (data && data.length < 1)) && <View style={styles.dataView}>
                    <Text style={styles.dataText}>
                        There are no statements
                    </Text>
                </View>}
            </View>
        )
    }
}
