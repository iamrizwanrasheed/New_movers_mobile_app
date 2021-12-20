import React from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

function WeightIcon({onPress,color}) {
    return (
        <TouchableWithoutFeedback onPress={onPress}>
        <FontAwesome
         color={color}
         name="suitcase"
         size={30}
        />
       </TouchableWithoutFeedback>
    );
}

export default WeightIcon;