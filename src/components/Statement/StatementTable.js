import React from 'react';
import { Text, View } from "native-base";
import * as Font from "expo-font";
import { StyleSheet, FlatList, AsyncStorage, ActivityIndicator, RefreshControl } from "react-native";
import { AntDesign } from '@expo/vector-icons';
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
        width: '24%'
    },
    block: {
        width: '27%'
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
        paddingLeft: 5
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
var pre = monthNames[Number(mm2 - 1)] + ' ' + dd2 + ' ' + yyyy2;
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
var today = monthNames[Number(mm - 1)] + ' ' + dd + ' ' + yyyy;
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
        let move_contract_name_temp = '';
        let move_contract_name = '';
        let date_temp = item.date.split('-');
        let full_date = monthNames[Number(date_temp[1] - 1)] + ' ' + date_temp[2] + ' ' + date_temp[0]

        if (item.share_type !== "To Compnay" && item.share_type !== "From Company") {
            move_contract_name_temp = item.move_contract_name.replace(/(<([^>]+)>)/gi, '').split(" ");
            move_contract_name = move_contract_name_temp[1] ? item.move_contract_name.replace(/(<([^>]+)>)/gi, '').substr(item.move_contract_name.replace(/(<([^>]+)>)/gi, '').indexOf(' ') + 1) : ''
        }

        return <View style={styles.dataContainer}>
            <View style={styles.dataSubContainer}>
                <View style={styles.dataTopView}>
                    <View style={styles.blockSmall}>
                        <View style={styles.blockAlignment}>
                            {item.share_type === "To Compnay" && item.share_type === "From Company" ?
                                <Text style={[styles.greyText, { paddingLeft: 0, fontWeight: 'bold' }]} numberOfLines={1}>
                                    {(item.share_type && ('$' + item.share_type)) || ''}
                                </Text>
                                :
                                <Text style={[styles.greyText, { paddingLeft: 0, fontWeight: 'bold' }]} numberOfLines={1}>
                                    {
                                        move_contract_name_temp[0] + ' ' + move_contract_name.substring(0, 1).toUpperCase()
                                        || 'Name'}
                                </Text>
                            }
                            <Text style={[styles.greyText, { paddingLeft: 0 }]} numberOfLines={1}>
                                {full_date || 'Date'}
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
                            {(item.cash && ('$' + item.cash)) || ''}
                        </Text>
                    </View>

                    <View style={styles.block}>
                        <Text style={[styles.greyBoldText, styles.textRight]} numberOfLines={1}>
                            {(item.balance && ('$' + item.balance)) || ''}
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

    getDateFormat(date) {
        let date_temp = date.split(' ')
        index = monthNames.findIndex(x => x === date_temp[0]);
        index = index + 1;
        let comb_date = date_temp[2] + '/' + index + '/' + date_temp[1];
        return comb_date;
    }

    datePikerFun(text) {
        return <DatePicker
            style={{ width: 160 }}
            date={text === 'from' ? this.state.dateFrom : this.state.dateTo}
            mode="date"
            placeholder="select date"
            format="MMM DD YYYY"
            minDate="2016 05 01"
            confirmBtnText="Confirm"
            cancelBtnText="Cancel"
            iconComponent={
                <AntDesign
                    size={26}
                    color='gray'
                    name='calendar'
                    style={{
                        position: 'absolute',
                        left: 8,
                        top: 6,
                    }}

                />}
            customStyles={{
                dateInput: {
                    paddingLeft: 8,
                    height: 40,
                    fontSize: 18,
                    borderRadius: 4,
                    borderWidth: 1,
                    backgroundColor: '#fff'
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
                    <View style={{ flexDirection: 'row', backgroundColor: '#eeeeee', padding: 5, height: 75, justifyContent: 'space-between', paddingTop: 1 }}>
                        <View style={{ flexDirection: 'column', padding: 5 }}>
                            <Text style={{ color: '#444444', paddingLeft: 2 }} >
                                From: {' '}
                            </Text>

                            {this.datePikerFun('from')}

                        </View>

                        {/* /////////////////// */}
                        <View style={{ flexDirection: 'column', padding: 5 }}>
                            <Text style={{ color: '#444444' }} >
                                To: {' '}
                            </Text>

                            {this.datePikerFun('to')}
                        </View>

                    </View>
                    <View style={styles.header}>
                        <View style={styles.blockSmall}>
                            <Text style={styles.headerText}>SOURCE</Text>
                        </View>
                        <View style={styles.blockSmall}>
                            <Text style={styles.headerText}> MY SHARE</Text>
                        </View>
                        <View style={styles.block}>
                            <Text style={[styles.headerText, styles.textCenter]}>RECEIVED</Text>
                        </View>
                        <View style={styles.block}>
                            <Text style={[styles.headerText, styles.textRight]}>OWED TO ME</Text>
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
