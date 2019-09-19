import React from 'react';
import {Body, Button, Text, View} from "native-base";
import {
    Container,
    Icon,
    Content,
    Card,
    CardItem,
} from 'native-base';
import * as Font from "expo-font";
import {StyleSheet} from "react-native";

const styles = StyleSheet.create({
    header: {
        width: '100%',
        height: 50,
        paddingVertical: 15,
        paddingHorizontal: 10,
        backgroundColor: '#eeeeee',
        borderBottomWidth: 1,
        borderColor: '#ccc',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    blockSmall: {
        width: '22%',
    },
    block: {
        width: '28%',
    },
    greyText: {
        color: '#444444',
        fontWeight: 'bold',
        fontSize: 12,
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
    }
})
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

    render() {
        const {data, loading} = this.props;
        return (
            <View>
                <View style={styles.header}>
                    <View style={styles.blockSmall}>
                        <Text style={styles.greyText}>EVENT</Text>
                    </View>
                    <View style={styles.blockSmall}>
                        <Text style={styles.greyText}>MY SHARE</Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.greyText, styles.textCenter]}>RECEIVED</Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.greyText, styles.textRight]}>OWED TO ME</Text>
                    </View>
                </View>
                {!loading && data && (data.length > 0) && data.map((el, idx) => {
                    <View key={idx}>
                        <View style={styles.blockSmall}>
                            <Text style={styles.greyText}>text</Text>
                        </View>
                        <View style={styles.blockSmall}>
                            <Text style={styles.greyText}>text</Text>
                        </View>
                        <View style={styles.block}>
                            <Text style={[styles.greyText, styles.textCenter]}>text</Text>
                        </View>
                        <View style={styles.block}>
                            <Text style={[styles.greyText, styles.textRight]}>text</Text>
                        </View>
                    </View>
                })}
                {!loading && (!data || (data && data.length < 1)) && <View style={styles.dataView}>
                    <Text style={styles.dataText}>
                        There are no statements
                    </Text>
                </View>}
            </View>
        )
    }
}
