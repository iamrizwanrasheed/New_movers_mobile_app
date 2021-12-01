import React, { useEffect, useState }  from 'react';
import {
    View,Text,Image
  } from "react-native";
import styles from "../stylesNative";
import { parseTwoDigitYear } from 'moment';
export default function RoomList({ ItemList }) {
    const [RoomDetailes, SetRoomDetailes] = useState({});

    useEffect(() => {
        SetRoomDetailes(ItemList);
    }, [ItemList]);
    return (
      <View style={styles.item}>
        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <Image  style={{width:60,height:60,}} source={{uri: 'https://oomovers.bookamove.com'+RoomDetailes.image,}} />
        </View>
        <View style={{flex:2,justifyContent:'center',alignItems:'center'}}>
            <Text style={styles.title}>{RoomDetailes.room_icon_name}</Text>
            {/* <Text style={styles.title}>Queen bed,6boxes</Text> */}
        </View>
        <View style={{flex:1,justifyContent:'center',alignItems:'center',}}>
        <View style={{flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
          {/* <Image  style={{width:20,height:20 ,margin:5,}} source={require('../../images/bag.png')} />
          <Image style={{ width:20,height:20,margin:5,}} source={require('../../images/bag.png')} /> */}
        </View>
        </View>
      </View>
    );
  };