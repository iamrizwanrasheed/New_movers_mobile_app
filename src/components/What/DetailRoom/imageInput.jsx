import React, { useState } from "react";
import { View, Image, Alert, TouchableOpacity } from "react-native";
import styles from "./styles";
import { AntDesign } from "@expo/vector-icons";
import ImageView from "./imageView";

function ImageInput({ imageUri, handleFilter }) {
  const [imageModal, setImageModal] = useState(false);

  const handleRemove = () => {
    Alert.alert("Delete", "Are you sure you want to delete this image?", [
      { text: "Yes", onPress: () => handleFilter(imageUri) },
      { text: "No" }
    ]);
  };

  const hideImage = () => {
    setImageModal(false);
  };

  return (
    <View>
      <TouchableOpacity
        style={{
          position: "absolute",
          zIndex: 1,
          alignSelf: "flex-end",
          padding: 10,
          top: -5,
          right: -5
        }}
        onPress={handleRemove}
      >
        <View style={{ borderRadius: 50, backgroundColor: "#444" }}>
          <AntDesign color="#EEE" name="closecircle" size={20} />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.container}
        onPress={() => setImageModal(true)}
      >
        <Image source={{ uri: imageUri }} style={styles.image} />
      </TouchableOpacity>
      <ImageView isVisible={imageModal} hide={hideImage} imageSrc={imageUri} />
    </View>
  );
}

export default ImageInput;
