import React, { Component } from "react";
import PropTypes from "prop-types";
import { View, Dimensions } from "react-native";
import moment from "moment";

import Event from "../Event/Event";

import styles, { CONTENT_OFFSET } from "./stylesNative";

const { width: screenWidth } = Dimensions.get("window");
const TIME_LABELS_COUNT = 48;
const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = MINUTES_IN_HOUR * 24;
const ROW_HEIGHT = 40;
const CONTENT_HEIGHT = ROW_HEIGHT * TIME_LABELS_COUNT;
const TIME_LABEL_WIDTH = 20;
const EVENTS_CONTAINER_WIDTH = screenWidth - TIME_LABEL_WIDTH - 35;

class Events extends Component {
  onEventPress = event => {
    const { onEventPress } = this.props;
    if (onEventPress) {
      onEventPress(event);
    }
  };
  // const Events = ({
  //   times,
  //   selectedDate,
  //   numberOfDays,
  //   onEventPress,
  //   events
  // }) => {
  //   function onEventPressLocal(event) {
  //     if (onEventPress) {
  //       onEventPress(event);
  //     }
  //   }

  //   function getEventItemWidth() {
  //     return EVENTS_CONTAINER_WIDTH / numberOfDays;
  //   }

  getEventsByNumberOfDays = (numberOfDays, events, selectedDate) => {
    // total stores events in each day of numberOfDays
    // example: [[event1, event2], [event3, event4], [event5]], each child array
    // is events for specific day in range
    const total = [];
    let initial = 0;
    if (numberOfDays === 7) {
      initial = 1;
      initial -= moment().isoWeekday();
    }
    for (let i = initial; i < numberOfDays + initial; i += 1) {
      // current date in numberOfDays, calculated from selected date
      const currenDate = moment(selectedDate).add(i, "d");

      // filter events that have startDate/endDate in current date
      let filteredEvents = events.filter(
        item =>
          currenDate.isSame(item.startDate, "day") ||
          currenDate.isSame(item.endDate, "day")
      );

      filteredEvents = filteredEvents.map(item => {
        let { startDate } = item;
        // if endDate is in next day, set starDate to begin time of current date (00:00)
        if (!currenDate.isSame(startDate, "day")) {
          startDate = currenDate.startOf("day").toDate();
        }
        return {
          ...item,
          startDate
        };
      });
      total.push(filteredEvents);
    }
    return total;
  };

  // function getEventsByNumberOfDays(sortedEvents) {
  //   // total stores events in each day of numberOfDays
  //   // example: [[event1, event2], [event3, event4], [event5]], each child array
  //   // is events for specific day in range
  //   const total = [];
  //   let initial = 0;
  //   if (numberOfDays === 7) {
  //     initial = 1;
  //     initial -= moment().isoWeekday();
  //   }
  //   for (let i = initial; i < numberOfDays + initial; i += 1) {
  //     // current date in numberOfDays, calculated from selected date
  //     const currenDate = moment(selectedDate).add(i, "d");

  //     // filter sortedEvents that have startDate/endDate in current date
  //     let filteredEvents = sortedEvents.filter(
  //       item =>
  //         currenDate.isSame(item.startDate, "day") ||
  //         currenDate.isSame(item.endDate, "day")
  //     );

  //     filteredEvents = filteredEvents.map(item => {
  //       let { startDate } = item;
  //       // if endDate is in next day, set starDate to begin time of current date (00:00)
  //       if (!currenDate.isSame(startDate, "day")) {
  //         startDate = currenDate.startOf("day").toDate();
  //       }
  //       return {
  //         ...item,
  //         startDate
  //       };
  //     });
  //     total.push(filteredEvents);
  //   }
  //   return total;
  // }

  getStyleForEvent = item => {
    const startHours = moment(item.startDate).hours();
    const startMinutes = moment(item.startDate).minutes();
    const totalStartMinutes = startHours * MINUTES_IN_HOUR + startMinutes;
    const topOffset =
      (totalStartMinutes * CONTENT_HEIGHT) / MINUTES_IN_DAY - 560;
    const height =
      (moment(item.endDate).diff(item.startDate, "minutes") * CONTENT_HEIGHT) /
      MINUTES_IN_DAY;
    const width = this.getEventItemWidth();

    return {
      top: topOffset + CONTENT_OFFSET,
      left: 0,
      height,
      width
    };
  };

  // function getStyleForEvent(item) {
  //   const startHours = moment(item.startDate).hours();
  //   const startMinutes = moment(item.startDate).minutes();
  //   const totalStartMinutes = startHours * MINUTES_IN_HOUR + startMinutes;
  //   const topOffset =
  //     (totalStartMinutes * CONTENT_HEIGHT) / MINUTES_IN_DAY - 560;
  //   const height =
  //     (moment(item.endDate).diff(item.startDate, "minutes") * CONTENT_HEIGHT) /
  //     MINUTES_IN_DAY;
  //   const width = getEventItemWidth();

  //   return {
  //     top: topOffset + CONTENT_OFFSET,
  //     left: 0,
  //     height,
  //     width
  //   };
  // }

  getEventsWithPosition = totalEvents => {
    const itemWidth = this.getEventItemWidth();
    return totalEvents.map(events => {
      // get position and width for each event
      const eventsWithStyle = events.reduce((eventsAcc, event, i) => {
        let numberOfDuplicate = 1;
        const style = this.getStyleForEvent(event);
        // check if previous events have the same position or not,
        // start from 0 to current index of event item
        for (let j = 0; j < i; j += 1) {
          const previousEvent = eventsAcc[j];
          // if left and top of previous event collides with current item,
          // move current item to the right and update new width for both
          const foundDuplicate =
            previousEvent.style.left === style.left &&
            previousEvent.style.top + previousEvent.style.height >= style.top;
          if (foundDuplicate) {
            numberOfDuplicate += 1;
            style.left = 5 + itemWidth / numberOfDuplicate;
            style.width = itemWidth / numberOfDuplicate;
            previousEvent.style.width = itemWidth / numberOfDuplicate;
          }
        }
        eventsAcc.push({
          data: event,
          style
        });
        return eventsAcc;
      }, []);
      return eventsWithStyle;
    });
  };

  getEventItemWidth = () => {
    const { numberOfDays } = this.props;
    return EVENTS_CONTAINER_WIDTH / numberOfDays;
  };

  // function getEventsWithPosition(totalEvents) {
  //   const itemWidth = getEventItemWidth();
  //   return totalEvents.map(eventsLocal => {
  //     // get position and width for each event
  //     const eventsWithStyle = eventsLocal.reduce((eventsAcc, event, i) => {
  //       let numberOfDuplicate = 1;
  //       const style = getStyleForEvent(event);
  //       // check if previous events have the same position or not,
  //       // start from 0 to current index of event item
  //       for (let j = 0; j < i; j += 1) {
  //         const previousEvent = eventsAcc[j];
  //         // if left and top of previous event collides with current item,
  //         // move current item to the right and update new width for both
  //         const foundDuplicate =
  //           previousEvent.style.left === style.left &&
  //           previousEvent.style.top + previousEvent.style.height >= style.top;
  //         if (foundDuplicate) {
  //           numberOfDuplicate += 1;
  //           style.left = 5 + itemWidth / numberOfDuplicate;
  //           style.width = itemWidth / numberOfDuplicate;
  //           previousEvent.style.width = itemWidth / numberOfDuplicate;
  //         }
  //       }
  //       eventsAcc.push({
  //         data: event,
  //         style
  //       });
  //       return eventsAcc;
  //     }, []);
  //     return eventsWithStyle;
  //   });
  // }

  sortEventByDates = events => {
    const sortedEvents = events
      .slice(0)
      .sort((a, b) => moment(a.startDate).diff(b.startDate, "minutes"));
    return sortedEvents;
  };

  // function sortEventByDates() {
  //   const sortedEvents = events
  //     .slice(0)
  //     .sort((a, b) => moment(a.startDate).diff(b.startDate, "minutes"));
  //   return sortedEvents;
  // }

  render() {
    const { events, numberOfDays, selectedDate, times } = this.props;
    const sortedEvents = this.sortEventByDates(events);
    // const sortedEvents = sortEventByDates();

    // console.log(sortedEvents);
    let totalEvents = this.getEventsByNumberOfDays(
      numberOfDays,
      sortedEvents,
      selectedDate
    );
    // let totalEvents = getEventsByNumberOfDays(sortedEvents);
    // console.log(totalEvents);
    totalEvents = this.getEventsWithPosition(totalEvents);
    // console.log(times);
    // console.log(totalEvents);

    return (
      <View style={styles.container}>
        {times.map(time => (
          <View
            key={`time-event${time}${Math.random()}`}
            style={styles.timeRow}
          >
            <View style={styles.timeLabelLine} />
          </View>
        ))}
        <View style={styles.events}>
          {totalEvents.map((eventsInSection, sectionIndex) => (
            <View
              key={`total-events${sectionIndex * Math.random()}`}
              style={styles.event}
            >
              {eventsInSection.map(item => (
                <Event
                  key={item.data.id}
                  event={item.data}
                  style={item.style}
                  onPress={this.onEventPressLocal}
                  // onPress={onEventPressLocal}
                />
              ))}
            </View>
          ))}
        </View>
      </View>
    );
  }
}

Events.propTypes = {
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  events: PropTypes.arrayOf(Event.propTypes.event),
  onEventPress: PropTypes.func,
  selectedDate: PropTypes.instanceOf(Date),
  times: PropTypes.arrayOf(PropTypes.string)
};

Events.defaultProps = {
  events: [],
  selectedDate: new Date()
};

export default Events;
