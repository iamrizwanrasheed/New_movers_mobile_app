import React from 'react';
import { Text, View } from "native-base";
import * as Font from "expo-font";
import { StyleSheet, FlatList, AsyncStorage, ActivityIndicator } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import DatePicker from 'react-native-datepicker'
import { getStatement } from '../../api';
///////////////////////////////////



/////////////////////////////////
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
        overflow: 'hidden',
        paddingLeft: 5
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
            dateFrom: null,
            dateTo: null,
            data: [],
            loading: false,

        }

    }

    async componentWillMount() {
        await Font.loadAsync({
            'roboto-regular': require('../../assets/fonts/Roboto-Regular.ttf'),
            'roboto-bold': require('../../assets/fonts/Roboto-Bold.ttf'),
        });
        this.setState({ fontLoaded: true });
    }

    renderItem(item) {
        return <View style={styles.dataContainer}>
            <View style={styles.dataSubContainer}>
                <View style={styles.dataTopView}>
                    <View style={styles.blockSmall}>
                        <View style={styles.blockAlignment}>
                            {item.share_type === "From Comany" ||
                                item.share_type == "To company" ?
                                <Text style={[styles.greyText, { paddingLeft: 0 }]} numberOfLines={1}>
                                    {(item.share_type && ('$' + item.share_type)) || ''}
                                </Text>
                                :
                                <Text style={[styles.greyText, { paddingLeft: 0 }]} numberOfLines={1}>
                                    {(item.move_contract_name.replace(/(<([^>]+)>)/gi, '') && (item.move_contract_name.replace(/(<([^>]+)>)/gi, ''))) || 'Name'}
                                </Text>

                            }

                            <Text style={[styles.greyText, { paddingLeft: 0 }]} numberOfLines={1}>
                                {item.date || 'Date'}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.blockSmall}>

                        <Text style={[styles.greyText, { paddingLeft: 18 }]} numberOfLines={1}>
                            {(item.share && ('$' + item.share)) || ''}
                        </Text>
                    </View>
                    <View style={styles.block}>
                        <Text style={[styles.greyText, styles.textCenter]} numberOfLines={1}>
                            {(item.total_balance && ('$' + item.total_balance)) || ''}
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

    sendDataFun(startDate, endDate) {
        this.setState({ loading: true })
        AsyncStorage.getItem('access_token', (err, token) => {
            AsyncStorage.getItem('company', (err, company) => {
                AsyncStorage.getItem('user_id', (err, user_id) => {
                    getStatement(token, company, user_id, startDate, endDate)

                        .then((response) => {
                            console.log(response);
                            if (response.status == 'ok') {

                                this.setState({ data: response.data, loading: false })
                            } else {
                                this.setState({ loading: false })
                            }



                        })
                        .catch((err) => {
                            console.log(response);
                            this.setState({ loading: false })
                        });
                });
            });
        });
    }

    datePikerFun(text) {
        return <DatePicker
            style={{ width: 125, }}
            date={text === 'from' ? this.state.dateFrom : this.state.dateTo}
            mode="date"
            placeholder="select date"
            format="YYYY/MM/DD"
            minDate="2016/05/01"
            confirmBtnText="Confirm"
            cancelBtnText="Cancel"
            customStyles={{
                dateIcon: {
                    position: 'absolute',
                    left: 0,
                    top: 4,
                    marginLeft: 0
                },
                dateInput: {
                    marginLeft: 36,
                    height: 30
                }
                // ... You can check the source to find the other keys.
            }}
            onDateChange={(date) => {
                console.warn(date)
                // this.fun(data)
                text === 'from' ?
                    this.sendDataFun(date, this.state.dateTo) : this.sendDataFun(this.state.dateFrom, date);

                text === 'from' ?
                    this.setState({ dateFrom: date }) : this.setState({ dateTo: date })

            }}
        />
    }
    render() {
        const { data, loading } = this.props;
        return (
            data.length > 0 ?
                <View>
                    <View style={{ flexDirection: 'row', padding: 5 }}>
                        <View style={{ flexDirection: 'row', padding: 5 }}>
                            <Text style={{ marginTop: 7 }}>
                                From: {' '}
                            </Text>

                            {this.datePikerFun('from')}

                        </View>

                        {/* /////////////////// */}
                        <View style={{ flexDirection: 'row', padding: 5 }}>
                            <Text style={{ marginTop: 7 }}>
                                To: {' '}
                            </Text>

                            {this.datePikerFun('to')}
                        </View>

                    </View>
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


                    {!this.state.loading ?
                        <View>

                            {!loading && (data && (data.length > 0)) &&
                                <FlatList
                                    data={this.state.data.length === 0 ? data : this.state.data}
                                    renderItem={({ item }) => this.renderItem(item)}
                                    keyExtractor={(item, index) => index.toString()}
                                />}
                            {!loading && (!data || (data && data.length < 1)) && <View style={styles.dataView}>
                                <Text style={styles.dataText}>
                                    There are no statements
                                 </Text>
                            </View>}

                        </View>
                        :
                        <ActivityIndicator
                            animating={true}
                            color="#000"
                            size='large'
                            style={{ padding: 10, alignSelf: "center", flex: 1 }}
                        />
                    }
                </View>
                : null
        )
    }
}
