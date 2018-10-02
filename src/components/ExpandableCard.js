import React from "react";
import { Card, CardItem, View, Container, Content } from "native-base";
import { StyleSheet, Text, TouchableOpacity, Animated } from "react-native";
import { Icon } from "react-native-elements";

export default class ExpandableCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: props.title,
      icon: props.icon,
      expanded: false,
      animation: new Animated.Value(50)
    };
  }

  toggle() {
    let initialValue = this.state.expanded
        ? this.state.maxHeight + this.state.minHeight
        : this.state.minHeight,
      finalValue = this.state.expanded
        ? this.state.minHeight
        : this.state.maxHeight + this.state.minHeight;

    this.setState({
      expanded: !this.state.expanded
    });

    this.state.animation.setValue(initialValue);
    Animated.spring(this.state.animation, {
      toValue: finalValue
    }).start();
  }

  _setMaxHeight(event) {
    this.setState({
      maxHeight: event.nativeEvent.layout.height
    });
  }

  _setMinHeight(event) {
    this.setState({
      minHeight: event.nativeEvent.layout.height,
      animation: new Animated.Value(event.nativeEvent.layout.height)
    });
  }

  render() {
    return (
      <Animated.View
        style={[styles.container, { height: this.state.animation }]}
      >
        <Card transparent style={{ height: "100%", borderRadius: 4 }}>
          <TouchableOpacity onPress={this.toggle.bind(this)}>
            <CardItem
              style={styles.titleContainer}
              onLayout={this._setMinHeight.bind(this)}
            >
              <Icon
                name={this.state.icon}
                type="font-awesome"
                size={16}
                color="#7a7a7a"
                iconStyle={{ padding: 10 }}
              />
              <Text style={styles.title}>{this.state.title}</Text>
            </CardItem>

            <CardItem
              style={styles.body}
              onLayout={this._setMaxHeight.bind(this)}
            >
              {this.props.children}
            </CardItem>
          </TouchableOpacity>
        </Card>
      </Animated.View>
    );
  }
}

var styles = StyleSheet.create({
  container: {
    backgroundColor: "transparent",
    margin: 2
  },
  titleContainer: {
    flexDirection: "row",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4
  },
  title: {
    flex: 1,
    padding: 10,
    color: "#2a2f43",
    fontWeight: "bold"
  },
  button: {},
  buttonImage: {
    width: 30,
    height: 25
  },
  body: {
    padding: 10,
    paddingTop: 0,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4
  }
});
