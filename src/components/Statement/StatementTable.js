import React from 'react';
import { Text, View } from "native-base";
import * as Font from "expo-font";
import { StyleSheet, FlatList, AsyncStorage, ActivityIndicator, RefreshControl } from "react-native";
import { AntDesign } from '@expo/vector-icons';
import DatePicker from 'react-native-datepicker'
import { getStatement } from '../../api';
import { FontAwesome } from "@expo/vector-icons";
///////////////////////////////////

/////////////////////////////////
const styles = StyleSheet.create({
    header: {
        width: '100%',
        height: 50,
        paddingVertical: 15,
        paddingHorizontal: 10,
        backgroundColor: '#eeeeee',
        borderBottomWidth: 1,
        borderColor: '#cccccc',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerText: {
        color: '#666',
        fontWeight: 'bold',
        fontSize: 12,
        overflow: 'hidden',
    },
    blockSmall: {
        width: '27%',
        textAlign: 'right',
        alignSelf: 'flex-end',
        alignItems: 'flex-end',
        justifyContent: 'flex-end'


    },
    block: {
        width: '32%',
        textAlign: 'right',
        alignSelf: 'flex-end',
        alignItems: 'flex-end',
        justifyContent: 'flex-end'
    },
    greyBoldText: {
        color: '#444444',
        fontWeight: 'bold',
        fontSize: 14,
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
        paddingHorizontal: 5,
    },
    dataSubContainer: {
        paddingHorizontal: 10,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderColor: '#eee',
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
        fontSize: 14,
        overflow: 'hidden',
        paddingLeft: 1,
    },
    notesText: {
        fontSize: 14,
        color: 'gray'
    }
});

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var today = new Date();
var pre = new Date();
pre.setDate(pre.getDate() - 30);
console.warn('pre ' + pre);
console.warn('today ' + today);
/////////////////
var dd2 = pre.getDate();
var mm2 = pre.getMonth() + 1; //January is 0!

var yyyy2 = pre.getFullYear();
if (dd2 < 10) {
    dd2 = '0' + dd2;
}
if (mm2 < 10) {
    mm2 = '0' + mm2;
}
var pre = dd2 + ' ' + monthNames[Number(mm2 - 1)] + ' ' + yyyy2;
/////////////////
var dd = today.getDate();
var mm = today.getMonth() + 1; //January is 0!

var yyyy = today.getFullYear();
if (dd < 10) {
    dd = '0' + dd;
}
if (mm < 10) {
    mm = '0' + mm;
}
var today = dd + ' ' + monthNames[Number(mm - 1)] + ' ' + yyyy;
export default class StatementTable extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            fontLoaded: false,
            dateFrom: pre,
            dateTo: today,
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
                    <View style={{ flex: 1, marginRight: 15 }}>
                        {(item.share_type === "To Company" || item.share_type === "From Company" || item.share_type === "Previous Balance") ?
                            <Text style={[styles.greyText, { paddingLeft: 0, fontWeight: 'bold' }]} numberOfLines={1}>
                                {item.share_type || ''}
                            </Text>
                            :
                            <Text style={[styles.greyText, { paddingLeft: 0, fontWeight: 'bold' }]} numberOfLines={1}>
                                {
                                    item.move_contract_name.replace(/(<([^>]+)>)/gi, '')
                                    || ''}
                            </Text>
                        }
                        <Text style={[styles.greyText, { paddingLeft: 0, fontSize: 13 }]} numberOfLines={1}>
                            {item.date || ''}
                        </Text>
                    </View>
                    <View style={{ flex: 3, flexDirection: 'row', paddingLeft: 3, justifyContent: 'space-around' }}>
                        <View style={styles.blockSmall}>
                            <Text style={[styles.greyText]} numberOfLines={1}>
                                {(item.share && ('$' + item.share)) || ''}
                            </Text>
                        </View>
                        <View style={[styles.block, { width: '27%' }]}>
                            <Text style={[styles.greyText, styles.textCenter]} numberOfLines={1}>
                                {(item.cash && ('$' + item.cash)) || ''}
                            </Text>
                        </View>

                        <View style={styles.block}>
                            <Text style={[styles.greyBoldText, styles.textRight]} numberOfLines={1}>
                                {(item.balance && ('$' + item.balance)) || ''}
                            </Text>
                        </View>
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

    getDateFormat(date) {
        let date_temp = date.split(' ')
        index = monthNames.findIndex(x => x === date_temp[1]);
        index = index + 1;
        let comb_date = date_temp[2] + '/' + index + '/' + date_temp[0];
        return comb_date;
    }

    datePikerFun(text) {
        return <DatePicker
            style={{ width: 136}}
            date={text === 'from' ? this.state.dateFrom : this.state.dateTo}
            mode="date"
            placeholder="select date"
            format="DD MMM YYYY"
            minDate="2016 05 01"
            confirmBtnText="Confirm"
            cancelBtnText="Cancel"
            iconComponent={
                <FontAwesome name='calendar' size={20} color='#ccc' style={{position: 'absolute', left: 10, top: 10}}/>
                // <AntDesign
                //     size={26}
                //     color='gray'
                //     name='calendar'
                //     style={{
                //         position: 'absolute',
                //         left: 12,
                //         top: 20,
                //     }}

                // />
            }
            customStyles={{
                dateInput: {
                    paddingLeft: 25,
                    height: 40,
                    fontSize: 16,
                    borderRadius: 4,
                    borderWidth: 1,
                    backgroundColor: '#fff',
                    borderColor: '#ccc',
                },
                placeholderText: {
                    fontSize: 15,
                },
                dateText: {
                    fontSize: 15,
                }
                // ... You can check the source to find the other keys.
            }}
            onDateChange={(date) => {
                text === 'from' ?
                    this.sendDataFun(this.getDateFormat(date), this.getDateFormat(this.state.dateTo)) : this.sendDataFun(this.getDateFormat(this.state.dateFrom), this.getDateFormat(date));
                text === 'from' ?
                    this.setState({ dateFrom: date }) : this.setState({ dateTo: date })
            }}
        />
    }

    onRefresh() {
        this.setState({
            fontLoaded: false,
            dateFrom: pre,
            dateTo: today,
            data: [],
            loading: false,
        }, () => {
            this.props.onRefresh()
        })

    }

    renderSeparator = () => (
        <View style={{ height: 1, width: '100%', backgroundColor: 'red' }} />
    )
    render() {
        const { data, loading } = this.props;
        return (
            data.length > 0 ?
                <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', backgroundColor: '#eeeeee', padding: 5, height: 80, justifyContent: 'space-between', paddingTop: 1 }}>
                        <View style={{ flexDirection: 'column', paddingBottom: 0, paddingTop: 14, paddingLeft: 10 }}>
                            <Text style={{ color: '#888', fontWeight: '600', fontSize: 12, paddingBottom: 4}} >
                                FROM: {' '}
                            </Text>

                            {this.datePikerFun('from')}

                        </View>

                        {/* /////////////////// */}
                        <View style={{ flexDirection: 'column', paddingBottom: 0, paddingTop: 14, paddingRight: 10 }}>
                            <Text style={{ color: '#888', fontWeight: '600', fontSize: 12, paddingBottom: 4}} >
                                TO: {' '}
                            </Text>

                            {this.datePikerFun('to')}
                        </View>

                    </View>
                    <View style={styles.header}>

                        <View style={{ flex: 1, marginRight: 12, flexDirection: 'row' }}>
                            <Text style={styles.headerText}>{'  '}SOURCE</Text>
                        </View>
                        <View style={{ flex: 3, flexDirection: 'row', justifyContent: 'space-around' }}>
                            <Text style={[styles.headerText, { marginRight: 0 }]}>{'    '} MY SHARE {'   '}</Text>
                            <Text style={styles.headerText}>RECEIVED {'  '}</Text>
                            <Text style={styles.headerText}>OWED TO ME{' '}</Text>
                        </View>
                    </View>


                    {!this.state.loading ?
                        <View >

                            {!loading && (data && (data.length > 0)) &&
                                <FlatList
                                    contentContainerStyle={{ marginBottom: 130, paddingBottom: 130 }}
                                    data={this.state.data.length === 0 ? data : this.state.data}
                                    refreshControl={(
                                        <RefreshControl
                                            onRefresh={() => this.onRefresh()} />
                                    )}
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
                            style={{
                                padding: 10, alignSelf: "center", flex: 1, backgroundColor: '#fff',
                                margin: 20
                            }}
                        />
                    }
                </View>
                : null
        )
    }
}
