import React, { useEffect, useRef, useState } from 'react';
import { Text,View,Image, TouchableOpacity,Alert, ScrollView, TouchableWithoutFeedback, TextInput, } from 'react-native';
import * as ImagePicker from "expo-image-picker";
import Modal from "react-native-modal";
import styles from "./styles";
import ImageInput from './imageInput';
import WeightIcon from './weightIcon';

function DetailRoom({visible,hide,RoomDetailes,updateData}) {
    const[modal,setModal]=useState(false);
    const [images,setImages]=useState([])
    const [icon,setIcon]=useState([1,2,3]);
    const [roomData,setRoomData]=useState(RoomDetailes);
    const scrollView = useRef();
    const [text,setText]=useState('');

    const PhotoModal=()=>{
        setModal(true)
    }

    const cancelModal=()=>{
        setModal(false)
    }

    useEffect(()=>setRoomData(RoomDetailes),[RoomDetailes])
    useEffect(()=>setImages(RoomDetailes?.all_images),[RoomDetailes])
    useEffect(()=> {updateData(roomData)},[roomData])
    useEffect(() => {
        requestPermission();
        requestPermissionLibrary();
      }, []);

    const handleRemove= uri =>{
        setImageUris(imageUris.filter(imageUri=> imageUri!==uri));
    }

      const requestPermission = async () => {
        const { granted } = await ImagePicker.requestCameraPermissionsAsync();
        if (!granted) alert("You need to enable permission to access the Camera.");
      };

      const requestPermissionLibrary = async () => {
        const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!granted) alert("You need to enable permission to access the library.");
      };

      const handlePress = async () => {
        try {
          const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
          });
          if (!result.cancelled) 
          setImages([...images, result.uri])
          setModal(false)
        } catch (error) {
          console.log("Error reading an image", error);
        }
      };   
      
      const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          quality: 1,
        });
        if (!result.cancelled) 
          setImages([...images, result.uri])
          setModal(false)
      };

      const getIconColor=(i)=>{
        if(i == 0 && (roomData.how_full==="lessly" || roomData.how_full==="lightly"||roomData.how_full==="moderately")){
          return "#4285F4";
        }
        if(i == 1 && (roomData.how_full==="lightly" || roomData.how_full==="moderately")){
          return "#4285F4";
        }
        if(i == 2 && roomData.how_full==="moderately"){
          return "#4285F4";
        }
        return "#aaa";
      }

      const updateIcon=(i)=>{
        switch(i){
        case 0: 
        setRoomData({...roomData,how_full:'lessly'})
          break
        case 1:
          setRoomData({...roomData,how_full:'lightly'})
          break
        case 2:
          setRoomData({...roomData,how_full:'moderately'})
          break
      }
      };

      const onChangeText=(text)=>{
        setText(text);
        setRoomData({...roomData,note:text});
      }

    return (
      <>
        <Modal isVisible={visible} style={styles.modal}>
        <View style={{flex:1,justifyContent:"center",}}>
         <View style={styles.header}>
            <Image  style={{width:100,height:100}} source={{uri: roomData.image,}} />
            <Text style={styles.titleModal}>{roomData.room_icon_name}</Text>
         </View>
         <View style={{backgroundColor:"#fff",paddingLeft:10}}>
           <Text style={styles.textList}>
             HOW FULL IS THIS ROOM?
           </Text>
           <View style={{flexDirection:'row',justifyContent:"space-around"}}>
             {icon.map((key,i)=><WeightIcon key={key} color={getIconColor(i)} onPress={()=>updateIcon(i)}/>)}
           </View>
           <View style={{flexDirection:'row',justifyContent:"space-around",paddingRight:8,paddingBottom:10}}>
             <Text style={styles.textList}>
              Light
             </Text>
             <Text style={styles.textList}>
              Average
             </Text>
             <Text style={styles.textList}>
              Full
             </Text>
           </View>
           <View>
             <Text style={styles.textList}>WHAT'S IN THIS ROOM?</Text>
             <ScrollView showsVerticalScrollIndicator style={{borderColor:'gray',borderWidth:1,height:80,marginRight:15,padding:5}}>
             <TextInput value={text} multiline={true} onChangeText={(t)=>onChangeText(t)}/>
             </ScrollView>
           </View>
         </View>
         <View style={{flexDirection:'row',backgroundColor:"#fff",paddingLeft:10,paddingRight:10}}>
           <ScrollView
          ref={scrollView}
          horizontal
          onContentSizeChange={() => scrollView.current.scrollToEnd()}
          >
          {images?.map(uri => (
                <ImageInput
                  imageUri={uri.image_url || uri}
                  key={uri.id}
                  handleFilter={uri => handleRemove(uri.image_url)}
                />
              ))}
          </ScrollView>
         </View>
         <View style={{flexDirection:'row',justifyContent:'space-around',backgroundColor:"#fff",paddingBottom:20}}>
          <TouchableOpacity style={styles.Btn} onPress={PhotoModal}>
             <Text style={styles.title}>
                 Photos
             </Text>
         </TouchableOpacity>
          <TouchableOpacity style={styles.Btn} onPress={hide}>
             <Text style={styles.title}>
                 Done
             </Text>
         </TouchableOpacity>
         </View>
        </View>
        </Modal>
        <Modal isVisible={modal} style={styles.photoModal}>
             <TouchableOpacity style={styles.listItem} onPress={handlePress}>
                 <Text style={styles.list}>camera</Text>
             </TouchableOpacity>
             <View style={{height:2}}/>
             <TouchableOpacity style={styles.listItem} onPress={pickImage}>
                 <Text style={styles.list}>Gallery</Text>
             </TouchableOpacity>
             <View style={{height:2}}/>
             <TouchableOpacity style={styles.listItem} onPress={cancelModal}>
                 <Text style={styles.list}>Cancel</Text>
             </TouchableOpacity>
         </Modal>
        </>
    );
}

export default DetailRoom;