import React from "react";
import {
  View,
  Image,
  Alert,
  TouchableOpacity
} from "react-native";
import styles from "./styles";
import { AntDesign } from "@expo/vector-icons";


function ImageInput({ imageUri, handleFilter }) {

    const handleRemove=()=>{
        Alert.alert("Delete", "Are you sure you want to delete this image?", [
            { text: "Yes", onPress:()=> handleFilter(imageUri) },
            { text: "No" },
        ]);
    }

  return (
    <View >
      <TouchableOpacity style={{position:'absolute',zIndex: 1,alignSelf:'flex-end'}} onPress={handleRemove}>
            <AntDesign
             color="#aaa"
             name="closecircle"
             size={20}
            />
      </TouchableOpacity>
      <View style={styles.container}>
         <Image source={{ uri: imageUri }} style={styles.image} />
      </View>
    </View>
  );
}


export default ImageInput;

