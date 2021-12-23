import React from 'react';
import { FontAwesome } from '@expo/vector-icons';
import { View } from 'react-native';

export default function BagQuantity() {
    return (
      <View style={{marginRight:5}}>
        <FontAwesome
             color="#aaa"
             name="suitcase"
             size={15}
            />
      </View>
    );
  };