import React, { useRef, } from "react";
import { View, ScrollView } from "react-native";
import styles from "./styles";
import ImageInput from "./imageInput";

function ImagePicker({ imageUris = [], onRemoveImage, onAddImage }) {
  const scrollView = useRef();

  return (
    <View>
      <ScrollView
        ref={scrollView}
        horizontal
        onContentSizeChange={() => scrollView.current.scrollToEnd()}
      >
        <View style={styles.containerImage}>
          {imageUris.map((uri) => (
            <View  style={styles.imageContainer}>
              <ImageInput
                imageUri={uri}
                key={uri}
                onChangeImage={() => onRemoveImage(uri)}
              />
            </View>
          ))}
          <ImageInput onChangeImage={(uri) => onAddImage(uri)} />
        </View>
      </ScrollView>
    </View>
  );
}

export default ImagePicker;