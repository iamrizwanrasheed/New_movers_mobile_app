import React from "react";
import { Card, CardItem, View } from "native-base";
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
        nextProps.move.surchage_selected != this.props.move.surchage_selected ||
        nextProps.move.tip_selected != this.props.move.tip_selected ||
        nextProps.move.fuel_cost_selected !=
          this.props.move.fuel_cost_selected ||
        nextProps.move.ferries_selected != this.props.move.ferries_selected ||
        nextProps.move.settlement_selected !=
          this.props.move.settlement_selected ||
        nextProps.move.insurance_selected !=
          this.props.move.insurance_selected ||
        nextProps.move.discount_selected != this.props.move.discount_selected ||
        nextProps.move.discount2_selected !=
          this.props.move.discount2_selected ||
        nextProps.move.discount3_selected !=
          this.props.move.discount3_selected) &&
      nextProps.title == "Money"
    ) {
      this.toggle();
    }
  }

  toggle() {
    const initialValue = this.state.expanded
      ? this.state.maxHeight + this.state.minHeight
      : this.state.minHeight;

    const finalValue = this.state.expanded
      ? this.state.minHeight
      : this.state.maxHeight + this.state.minHeight;

    this.setState({
      expanded: !this.state.expanded
    });

    this.state.animation.setValue(initialValue);
    Animated.spring(this.state.animation, {
      toValue: finalValue,
      friction: 10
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
        <View style={styles.cardWrapper}>
          <Card style={styles.modifiedCard}>
            {/* Card Header container */}
            <TouchableOpacity onPress={this.toggle.bind(this)}>
              <CardItem
                style={styles.cardHeaderContainer}
                onLayout={this._setMinHeight.bind(this)}
              >
                {/* Title container */}
                <View style={styles.titleContainer}>
                  <FontAwesome
                    name={this.state.icon}
                    size={16}
                    color="#7a7a7a"
                  />
                  <Text style={styles.title}>{this.state.title}</Text>
                  {this.state.info && !this.state.expanded ? (
                    <Text style={{ fontWeight: "bold" }}>
                      {this.state.info}
                    </Text>
                  ) : null}
                </View>
              </CardItem>
            </TouchableOpacity>

            {/* Card Body */}
            <CardItem
              style={styles.body}
              onLayout={this._setMaxHeight.bind(this)}
            >
              {React.Children.map(this.props.children, (child, i) => {
                // Ignore the first child
                if (i > 0) return;
                return child;
              })}
            </CardItem>
          </Card>
        </View>
        {/* Alerts container */}
        <View style={styles.alertContainer} onPress={this.toggle.bind(this)}>
          {React.Children.map(this.props.children, (child, i) => {
            // Ignore the second child
            if (i == 0) return;
            return child;
          })}
          <Text style={{ flex: 1 }} />
        </View>
      </Animated.View>
    );
  }
}

var styles = StyleSheet.create({
  container: {
    position: "relative",
    marginBottom: 8,
    marginTop: 8,
    flexDirection: "column",
    backgroundColor: "transparent"
  },
  cardWrapper: {
    overflow: "hidden",
    borderRadius: 8,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    //borderWidth: StyleSheet.hairlineWidth,
    borderWidth: 1,
    height: "100%",
    marginLeft: 0,
    marginRight: 0
  },
  modifiedCard: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderRadius: 8,
    marginTop: 0,
    marginBottom: 0,
    marginRight: 0,
    marginLeft: 0,
    padding: 0,
    shadowColor: null,
    shadowOffset: null,
    shadowOpacity: null,
    shadowRadius: null,
    elevation: null
  },
  cardHeaderContainer: {
    padding: 16,
    flexDirection: "column",
    paddingTop: 24,
    paddingBottom: 24,
    backgroundColor: "transparent",
    top: -1
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
    //paddingBottom: 8,
  },
  alertContainer: {
    flexDirection: "row-reverse",
    position: "absolute",
    right: 0,
    top: -8,
    justifyContent: "flex-end",
    alignSelf: "flex-end",
    zIndex: 1
  },
  title: {
    flex: 1,
    marginLeft: 8,
    color: "#444",
    fontWeight: "bold",
    fontSize: 16
  },
  button: {},
  buttonImage: {
    width: 30,
    height: 25
  },
  body: {
    padding: 16,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: "#eee",
    borderColor: "#ccc",
    borderTopWidth: 1
  }
});
