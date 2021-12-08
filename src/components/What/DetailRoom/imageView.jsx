import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Modal from "react-native-modal";


function ImageView({isVisible,hide,imageSrc}) {
    return (
        <Modal isVisible={isVisible}>
            <View style={{backgroundColor:"#333333",flex:1}}>
            <TouchableOpacity onPress={hide} style={{alignItems:"flex-end"}}>
            <AntDesign
             color="#fff"
             name="closecircle"
             size={25}
            />
            </TouchableOpacity>
            <View style={{justifyContent:"center",alignItems:"center"}}>
            <Image source={{uri:imageSrc}} style={{width:"100%",height:"100%"}} resizeMode="center"/>
            </View>
            </View>
        </Modal>
    );
}

export default ImageView;