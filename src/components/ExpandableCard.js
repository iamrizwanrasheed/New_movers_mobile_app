import React from "react";
import { Card, CardItem } from "native-base";
import { StyleSheet, Text, TouchableOpacity, Animated } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default class ExpandableCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: props.title,
      icon: props.icon,
      info: props.info,
      expanded: false,
      animation: new Animated.Value(50)
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.info != this.props.info) {
      this.setState({
        info: nextProps.info
      });
    }

    if (
      (nextProps.move.packing_selected != this.props.move.packing_selected ||
        nextProps.move.other_cost_selected !=
          this.props.move.other_cost_selected ||
        nextProps.move.surchage_selected !=
          this.props.move.surchage_selected) &&
      nextProps.title == "Money"
    ) {
      this.toggle()
      // console.log("Added or removed packing selected on Expandable Card");
      // // this.toggle();
      // let finalValue = this.state.maxHeight + 200;
      // this.state.animation.setValue(this.state.maxHeight);
      // Animated.spring(this.state.animation, {
      //   toValue: finalValue
      // }).start();
      // }
    }
    // this.toggle();
    //   console.log(
    //     "component will receive props on Expandable Card",
    //     nextProps.children
    //   );
    //   let finalValue = this.state.maxHeight + 1000;
    //   this.state.animation.setValue(this.state.maxHeight);
    //   Animated.spring(this.state.animation, {
    //     toValue: finalValue
    //   }).start();
    // }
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
              <FontAwesome name={this.state.icon} size={16} color="#7a7a7a" />
              <Text style={styles.title}>{this.state.title}</Text>
              {this.state.info ? (
                <Text style={{ fontWeight: "bold" }}>{this.state.info}</Text>
              ) : null}
            </CardItem>
          </TouchableOpacity>

          <CardItem
            style={styles.body}
            onLayout={this._setMaxHeight.bind(this)}
          >
            {this.props.children}
          </CardItem>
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
