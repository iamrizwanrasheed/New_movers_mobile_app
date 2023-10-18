import { AntDesign } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {Modal, TouchableOpacity, View, Text} from 'react-native';



const TimeModal = ({onOkPress,value,animationType="fade", transparent=true, visible, onRequestClose, increament=1}) => {
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);

    useEffect(() => {
        if (value != undefined){
            const time = value?.split(":");
            setHours(+time?.[0]);
            setMinutes(+time?.[1])            
        }
    },[]);
    const minutesIncr = () => {
        if (minutes >= 59){
            setMinutes(0)
            setHours(hours + 1)
        }else {
            setMinutes(minutes + increament)
        }
    }

    const minutesDecr = () => {
        if (minutes <= 0){
            setMinutes(0)
        }else {
            setMinutes(minutes - increament)
        }
    }

    const hoursIncr = () => {
        if (hours < 23){
            setHours(hours + 1)
        }
    }

    const hoursDecr = () => {
        if (hours <= 0){
            setHours(0)
        }else {
            setHours(hours - 1)
        }
    }

    return (
        <Modal
            animationType={animationType}
            transparent={transparent}
            visible={visible}
            onRequestClose={onRequestClose}
        >
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{width: "87%", backgroundColor: 'white', padding: 20, borderRadius: 10, elevation: 5 }}>
                    <View style={{flexDirection: "row", justifyContent: 'center', alignItems: 'center'}}>
                    <View style={{justifyContent: 'center', alignItems: 'center'}}>
                        <TouchableOpacity onPress={hoursIncr}>
                            <AntDesign name="up" size={34} color="black" />
                        </TouchableOpacity>
                        <Text style={{fontSize: 22}}>{hours >= 9 ? hours: "0"+hours}</Text>
                        <TouchableOpacity onPress={hoursDecr}>
                            <AntDesign name="down" size={34} color="black" />
                        </TouchableOpacity>
                    </View>
                    <Text style={{fontSize: 28, marginBottom: 5, marginLeft: 5, marginRight: 5}}>:</Text>
                    <View style={{justifyContent: 'center', alignItems: 'center'}}>
                        <TouchableOpacity onPress={minutesIncr}>
                            <AntDesign name="up" size={34} color="black" />
                        </TouchableOpacity>
                        <Text style={{fontSize: 22}}>{minutes >= 10 ? minutes: "0"+minutes}</Text>
                        <TouchableOpacity onPress={minutesDecr}>
                        <AntDesign name="down" size={34} color="black" />
                        </TouchableOpacity>
                    </View>
                    </View>
                    <View style={{flexDirection: 'row', justifyContent: 'flex-end', marginTop: 20}}>
                    <TouchableOpacity onPress={onRequestClose}>
                        <View style={{width: 50}}>
                        <Text>Cancel</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => onOkPress(hours,minutes)}>
                        <View style={{width: 50, justifyContent: 'center', alignItems: 'center'}}>
                        <Text>Ok</Text>
                        </View>
                    </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>  
    );
}
export default TimeModal;