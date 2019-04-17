import React from 'react';
import { Card, CardItem, View } from 'native-base';
import {
  StyleSheet, Text, TouchableOpacity, Animated,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default class ExpandableCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: props.title,
      icon: props.icon,
      info: props.info,
      expanded: false,
      animation: new Animated.Value(50),
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.info != this.props.info) {
      this.setState({
        info: nextProps.info,
      });
    }

    if (
      (nextProps.move.packing_selected != this.props.move.packing_selected
        || nextProps.move.other_cost_selected
          != this.props.move.other_cost_selected
        || nextProps.move.surchage_selected
          != this.props.move.surchage_selected)
      && nextProps.title == 'Money'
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
      expanded: !this.state.expanded,
    });

    this.state.animation.setValue(initialValue);
    Animated.spring(this.state.animation, {
      toValue: finalValue,
      friction: 10
    }).start();
  }

  _setMaxHeight(event) {
    this.setState({
      maxHeight: event.nativeEvent.layout.height,
    });
  }

  _setMinHeight(event) {
    this.setState({
      minHeight: event.nativeEvent.layout.height,
      animation: new Animated.Value(event.nativeEvent.layout.height),
    });
  }

  render() {
    return (
      <Animated.View
        style={[styles.container, { height: this.state.animation }]}
      >
        <Card style={{ height: '100%', borderRadius: 4, elevation: 2 }}>
          {/* Card Header container */}
          <TouchableOpacity onPress={this.toggle.bind(this)}>
            <CardItem
              style={styles.cardHeaderContainer}
              onLayout={this._setMinHeight.bind(this)}
            >
              {/* Title container */}
              <View style={styles.titleContainer}>
                <FontAwesome name={this.state.icon} size={16} color="#7a7a7a" />
                <Text style={styles.title}>{this.state.title}</Text>
                {this.state.info && !this.state.expanded ? (
                  <Text style={{ fontWeight: 'bold' }}>{this.state.info}</Text>
                ) : null}
              </View>

              {/* Alerts container */}
              <View style={styles.alertContainer}>
                {React.Children.map(this.props.children, (child, i) => {
                  // Ignore the second child
                  if (i == 0) return;
                  return child;
                })}
                <Text style={{ flex: 1 }} />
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
      </Animated.View>
    );
  }
}

var styles = StyleSheet.create({
  container: {
    marginTop: 8,
    overflow: 'hidden'
  },
  cardHeaderContainer: {
    flexDirection: 'column',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },
  alertContainer: {
    flexDirection: 'row',
  },
  title: {
    flex: 1,
    marginLeft: 10,
    color: '#2a2f43',
    fontWeight: 'bold',
  },
  button: {},
  buttonImage: {
    width: 30,
    height: 25,
  },
  body: {
    padding: 10,
    paddingTop: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
});
