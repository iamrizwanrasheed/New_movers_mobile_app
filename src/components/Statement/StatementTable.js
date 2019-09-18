import React from 'react';
import {Body, Button, Text, View} from "native-base";
import {
    Container,
    Icon,
    Content,
    Card,
    CardItem,
} from 'native-base';
import * as Font from "expo-font";

export default class StatementTable extends React.Component {
    constructor() {
        super();
        this.state = {
            fontLoaded: false,
        }
    }

    async componentWillMount() {
        await Font.loadAsync({
            'roboto-regular': require('../../assets/fonts/Roboto-Regular.ttf'),
            'roboto-bold': require('../../assets/fonts/Roboto-Bold.ttf'),
        });
        this.setState({fontLoaded: true});
    }


    render() {
        const {navigate, data} = this.props.navigation;
        return (
            <View>
                <View style={{width: '100%', height: 50}}>
                    {/* Та серая фигня из трело картинки с 4 мя тайтлами*/}
                </View>

                {data && (data.length > 0) && data.map((el, idx) => {
                    <View key={idx}>
                        {/* Парсим дату*/}
                    </View>
                })}

            </View>

        )
    }
}