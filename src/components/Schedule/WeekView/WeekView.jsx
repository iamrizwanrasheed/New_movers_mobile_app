import React, { Component, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { View, ScrollView, Dimensions, Text } from "react-native";
import moment from "moment";
import { setLocale } from "../../../utils/schedule/utils";
import Events from "../Events/Events";
import Header from "../Header/Header";
import styles from "./stylesNative";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const TIME_LABELS_COUNT = 39;

export default class WeekView extends Component {
  // const WeekView = ({
  //   onSwipePrev,
  //   onSwipeNext,
  //   events,
  //   selectedDate,
  //   numberOfDays,
  //   onEventPress,
  //   headerStyle,
  //   formatDateHeader,
  //   locale
  // }) => {
  //   const [currentMoment, setCurrentMoment] = useState(
  //     selectedDate ? selectedDate : new Date()
  //   );
  //   let calendar = null;

  //   useEffect(() => {
  //     setCurrentMoment(selectedDate);
  //   }, [selectedDate]);

  // function generateTimes() {
  //   const times = [];
  //   for (let i = 14; i < TIME_LABELS_COUNT; i += 1) {
  //     const minutes = i % 2 === 0 ? "00" : "30";
  //     const hour = Math.floor(i / 2);
  //     const time = minutes === "30" ? "" : `${hour}:${minutes}`;
  //     times.push(time);
  //   }
  //   return times;
  // }

  // let times = generateTimes();

  constructor(props) {
    super(props);
    this.state = {
      currentMoment: props.selectedDate
    };
    this.calendar = null;
    setLocale(props.locale);
    this.times = this.generateTimes();
  }

  componentDidMount() {
    requestAnimationFrame(() => {
      this.calendar.scrollTo({
        y: 0,
        x: 2 * (SCREEN_WIDTH - 60),
        animated: false
      });
    });
  }

  // useEffect(() => {
  //   requestAnimationFrame(() => {
  //     if (calendar !== null) {
  //       calendar.scrollTo({
  //         y: 0,
  //         x: 2 * (SCREEN_WIDTH - 60),
  //         animated: false
  //       });
  //     }
  //   });
  // }, [calendar]);

  // useEffect(() => {
  //   if (selectedDate) {
  //     setCurrentMoment(selectedDate);
  //   }
  //   setLocale(locale);
  // }, [selectedDate, locale]);

  /** TODO: See for quit this code */
  UNSAFE_componentWillReceiveProps(nextProps) {
    if (nextProps.selectedDate) {
      this.setState({ currentMoment: nextProps.selectedDate });
    }
    if (nextProps.locale !== this.props.locale) {
      setLocale(nextProps.locale);
    }
  }

  componentDidUpdate() {
    this.calendar.scrollTo({
      y: 0,
      x: 2 * (SCREEN_WIDTH - 60),
      animated: false
    });
  }

  generateTimes = () => {
    const times = [];
    for (let i = 14; i < TIME_LABELS_COUNT; i += 1) {
      const minutes = i % 2 === 0 ? "00" : "30";
      const hour = Math.floor(i / 2);
      const time = minutes === "30" ? "" : `${hour}:${minutes}`;
      times.push(time);
    }
    return times;
  };

  scrollEnded = event => {
    const {
      nativeEvent: { contentOffset, contentSize }
    } = event;
    const { x: position } = contentOffset;
    const { width: innerWidth } = contentSize;
    const newPage = (position / innerWidth) * 5;
    const { onSwipePrev, onSwipeNext, numberOfDays } = this.props;
    const { currentMoment } = this.state;
    requestAnimationFrame(() => {
      const newMoment = moment(currentMoment)
        .add((newPage - 2) * numberOfDays, "d")
        .toDate();

      this.setState({ currentMoment: newMoment });

      if (newPage < 2) {
        onSwipePrev && onSwipePrev(newMoment);
      } else if (newPage > 2) {
        onSwipeNext && onSwipeNext(newMoment);
      }
    });
  };

  // function scrollEnded(event) {
  //   const {
  //     nativeEvent: { contentOffset, contentSize }
  //   } = event;
  //   const { x: position } = contentOffset;
  //   const { width: innerWidth } = contentSize;
  //   const newPage = (position / innerWidth) * 5;
  //   // const { onSwipePrev, onSwipeNext, numberOfDays } = this.props;
  //   requestAnimationFrame(() => {
  //     const newMoment = moment(currentMoment)
  //       .add((newPage - 2) * numberOfDays, "d")
  //       .toDate();

  //     setCurrentMoment(newMoment);

  //     if (newPage < 2) {
  //       onSwipePrev && onSwipePrev(newMoment);
  //     } else if (newPage > 2) {
  //       onSwipeNext && onSwipeNext(newMoment);
  //     }
  //   });
  // }

  scrollViewRef = ref => {
    this.calendar = ref;
  };

  // function scrollViewRef(ref) {
  //   calendar = ref;
  // }

  prepareDates = (currentMoment, numberOfDays) => {
    const dates = [];
    for (let i = -2; i < 3; i += 1) {
      const date = moment(currentMoment).add(numberOfDays * i, "d");
      dates.push(date);
    }
    return dates;
  };

  // function prepareDates() {
  //   const dates = [];
  //   for (let i = -2; i < 3; i += 1) {
  //     const date = moment(currentMoment).add(numberOfDays * i, "d");
  //     dates.push(date);
  //   }
  //   return dates;
  // }

  render() {
    const {
      numberOfDays,
      headerStyle,
      formatDateHeader,
      onEventPress,
      events
    } = this.props;
    const { currentMoment } = this.state;

    const dates = this.prepareDates(currentMoment, numberOfDays);
    // const dates = prepareDates(currentMoment, numberOfDays);

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Header
            style={headerStyle}
            formatDate={formatDateHeader}
            selectedDate={currentMoment}
            numberOfDays={numberOfDays}
          />
        </View>
        <ScrollView>
          <View style={styles.scrollViewContent}>
            <View style={styles.timeColumn}>
              {this.times.map(time => (
                <View key={`time-${Math.random()}`} style={styles.timeLabel}>
                  <Text style={styles.timeText}>{time}</Text>
                </View>
              ))}
            </View>
            <ScrollView
              horizontal
              pagingEnabled
              automaticallyAdjustContentInsets={false}
              onMomentumScrollEnd={this.scrollEnded}
              ref={this.scrollViewRef}
            >
              {dates.map(date => (
                <View
                  key={`week-${Math.random()}`}
                  style={{ flex: 1, width: SCREEN_WIDTH - 60 }}
                >
                  {/* {console.log(date.toDate())} */}
                  <Events
                    key={date}
                    times={this.times}
                    selectedDate={date.toDate()}
                    numberOfDays={numberOfDays}
                    onEventPress={onEventPress}
                    events={events}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      </View>
    );
  }
}

WeekView.propTypes = {
  events: Events.propTypes.events,
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  onSwipeNext: PropTypes.func,
  onSwipePrev: PropTypes.func,
  formatDateHeader: PropTypes.string,
  onEventPress: PropTypes.func,
  headerStyle: PropTypes.object,
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  locale: PropTypes.string
};

WeekView.defaultProps = {
  events: [],
  locale: "en"
};

// export default WeekView;
