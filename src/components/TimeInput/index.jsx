import { useEffect, useState } from "react";
import {View,Text, TouchableWithoutFeedback} from "react-native";

const TimeInput = ({label= "Move Date", onPress, textPosition="center", value, disabled=false}) => {
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const toggleDatePicker = () => {
    setDatePickerVisibility(!isDatePickerVisible);
  };


const getValue = () => {
    if (value != undefined){
        const time = value?.split(":");
        const hours = +time?.[0];
        const minutes = +time?.[1];
        return  `${hours >= 9 ? hours: "0"+hours}:${minutes >= 10 ? minutes: "0"+minutes}`           
    }
}
  const getWidth = () => {
    if (label.length > 12 && label.length < 15){ 
        return label.length * 6;
    }
    return label.length * 7;
  }

  

    return (
        <View style={{marginBottom: 4}}>
            <TouchableWithoutFeedback disabled={disabled} onPress={onPress} >
                <View style={{width: "100%", height: 56, borderWidth: 1, borderRadius: 4, borderColor: "#0c3980"}}>
                    <Text 
                        style={{
                            width: getWidth(), 
                            marginLeft: 5,
                            fontSize: 12, 
                            fontWeight: '400', 
                            marginTop: -10, 
                            backgroundColor: "#fff", 
                            color: "#0c3980", 
                            textAlign: 'center'}}
                            >
                            {label}
                            </Text>
                    {value && <Text style={{alignSelf: textPosition, fontSize: 15, paddingLeft: 10, paddingRight: 10, textAlignVertical: 'center', height: 40}}>{getValue(value)}</Text>}
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
}

export default TimeInput;