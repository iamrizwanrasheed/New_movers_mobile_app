import React, { useState } from 'react';
import { View } from 'react-native';
import ImagePicker from './imagepicker';

function AddPhoto() {
    const [imageUris,setImageUris]=useState([])

    const handleAdd= uri=>{
        setImageUris([...imageUris,uri]);
    }

    const handleRemove= uri =>{
        setImageUris(imageUris.filter(imageUri=> imageUri!==uri));
    }
    return (
        <View>
            {/* <ImagePicker
            imageUris={imageUris}
            onAddImage={handleAdd}
            onRemoveImage={handleRemove}
            /> */}
        </View>
    );
}

export default AddPhoto;