import { AntDesign, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Modal from "react-native-modal";


function ImageView({isVisible,hide,imageSrc}) {
    return (
        <Modal isVisible={isVisible} onBackButtonPress={hide}>
            <View style={{backgroundColor:"#939799",flex:1}}>
            <TouchableOpacity onPress={hide}>
            <Ionicons
             color="#000000"
             name="arrow-back"
             size={22}
            />
            </TouchableOpacity>
            <View style={{justifyContent:"center",alignItems:"center"}}>
            <Image source={{uri:imageSrc}} style={{width:"100%",height:"100%"}} resizeMode="contain"/>
            </View>
            </View>
        </Modal>
    );
}

export default ImageView;