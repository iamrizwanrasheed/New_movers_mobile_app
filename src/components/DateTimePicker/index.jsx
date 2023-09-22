import RNDateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {View,Text, TouchableWithoutFeedback} from "react-native";
import { getDateFormat, getTimeFormat } from "../../utils/helperFunction";

const DateTimePicker = ({label= "Move Date",type= "", textPosition="center", value, onChange, mode = "date", disabled=false, format = true}) => {
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const toggleDatePicker = () => {
    setDatePickerVisibility(!isDatePickerVisible);
  };

  const handleDateChange = (event, selectedDate) => {
    toggleDatePicker();
    
    if(mode == "time" && selectedDate !== undefined && event.type !== "dismissed" && !format){
        onChange(type, selectedDate);
    }else if (mode == "time" && selectedDate !== undefined && event.type !== "dismissed"){
        onChange(type,getTimeFormat(selectedDate));
    } else if (selectedDate !== undefined && event.type !== "dismissed") {
      onChange(type,getDateFormat(selectedDate));
    }
  };

  const getWidth = () => {
    if (label.length > 12 && label.length < 15){ 
        return label.length * 6;
    }
    return label.length * 7;
  }

  

    return (
        <View style={{marginBottom: 4}}>
            <TouchableWithoutFeedback disabled={disabled} onPress={toggleDatePicker} >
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
                    {value && <Text style={{alignSelf: textPosition, fontSize: 15, paddingLeft: 10, paddingRight: 10, textAlignVertical: 'center', height: 40}}>{value+""}</Text>}
                </View>
            </TouchableWithoutFeedback>
            {isDatePickerVisible && 
                <RNDateTimePicker 
                    value={new Date()} 
                    mode={mode} 
                    display="default" 
                    is24Hour={false} 
                    dateFormat="day-month-year"
                    onChange={handleDateChange} 
                />
            }
        </View>
    );
}

export default DateTimePicker;