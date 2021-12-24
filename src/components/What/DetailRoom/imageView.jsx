import {  FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Modal from "react-native-modal";


function ImageView({isVisible,hide,imageSrc}) {
    return (
        <Modal isVisible={isVisible} onBackButtonPress={hide}>
            <View style={{backgroundColor:"#fff",flex:1}}>
            <TouchableOpacity onPress={hide} style={{ position: "absolute", zIndex: 1,padding:10}}>
            <FontAwesome5 solid name="arrow-left" size={20} color="#aaaaaa" />
            </TouchableOpacity>
            <View style={{justifyContent:"center",alignItems:"center",overflow:"hidden"}}>
            <Image source={{uri:imageSrc}} style={{width:"100%",height:"100%"}} resizeMode="contain"/>
            </View>
            </View>
        </Modal>
    );
}

export default ImageView;