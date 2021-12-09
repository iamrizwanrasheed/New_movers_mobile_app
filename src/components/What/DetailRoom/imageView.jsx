import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Modal from "react-native-modal";


function ImageView({isVisible,hide,imageSrc}) {
    return (
        <Modal isVisible={isVisible}>
            <View style={{backgroundColor:"#939799",flex:1}}>
            <TouchableOpacity onPress={hide} 
            style={{alignItems:"flex-end",zIndex: 1,alignSelf:'flex-end',position: 'absolute',top:5,
            right: 5,
            }}>
            <AntDesign
             color="#000000"
             name="closecircle"
             size={25}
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