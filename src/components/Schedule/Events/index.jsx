import React from "react";
import PropTypes from "prop-types";
import { View, Dimensions } from "react-native";
import moment from "moment";

import Event from "../Event";

import styles, { CONTENT_OFFSET } from "./stylesNative";

const { width: screenWidth } = Dimensions.get("window");
const TIME_LABELS_COUNT = 48;
const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = MINUTES_IN_HOUR * 24;
const ROW_HEIGHT = 40;
const CONTENT_HEIGHT = ROW_HEIGHT * TIME_LABELS_COUNT;
const TIME_LABEL_WIDTH = 20;
const EVENTS_CONTAINER_WIDTH = screenWidth - TIME_LABEL_WIDTH - 35;

const Events = ({
  times,
  selectedDate,
  numberOfDays,
  onEventPress,
  events
}) => {
  function onEventPressLocal(event) {
    if (onEventPress) {
      onEventPress(event);
    }
  }

  function getEventItemWidth() {
    return EVENTS_CONTAINER_WIDTH / numberOfDays;
  }

  function getEventsByNumberOfDays(sortedEvents) {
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

      // filter sortedEvents that have startDate/endDate in current date
      let filteredEvents = sortedEvents.filter(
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
  }

  function getStyleForEvent(item) {
    const startHours = moment(item.startDate).hours();
    const startMinutes = moment(item.startDate).minutes();
    const totalStartMinutes = startHours * MINUTES_IN_HOUR + startMinutes;
    const topOffset =
      (totalStartMinutes * CONTENT_HEIGHT) / MINUTES_IN_DAY - 560;
    const height =
      (moment(item.endDate).diff(item.startDate, "minutes") * CONTENT_HEIGHT) /
      MINUTES_IN_DAY;
    const width = getEventItemWidth();

    return {
      top: topOffset + CONTENT_OFFSET,
      left: 0,
      height,
      width
    };
  }

  function getEventsWithPosition(totalEvents) {
    const itemWidth = getEventItemWidth();
    return totalEvents.map(totalEventsChildren => {
      // get position and width for each event
      const eventsWithStyle = totalEventsChildren.reduce(
        (eventsAcc, event, i) => {
          let numberOfDuplicate = 1;
          const style = getStyleForEvent(event);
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
        },
        []
      );
      return eventsWithStyle;
    });
  }

  function sortEventByDates() {
    const sortedEvents = events
      .slice(0)
      .sort((a, b) => moment(a.startDate).diff(b.startDate, "minutes"));
    return sortedEvents;
  }

  const sortedEvents = sortEventByDates();

  let totalEvents = getEventsByNumberOfDays(sortedEvents);

  totalEvents = getEventsWithPosition(totalEvents);

  return (
    <View style={styles.container}>
      {times.map(time => (
        <View key={`time-event${time}${Math.random()}`} style={styles.timeRow}>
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
                onPress={onEventPressLocal}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

Events.propTypes = {
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  events: PropTypes.arrayOf(Event.propTypes.event),
  onEventPress: PropTypes.func.isRequired,
  selectedDate: PropTypes.instanceOf(Date),
  times: PropTypes.arrayOf(PropTypes.string).isRequired
};

Events.defaultProps = {
  events: [],
  selectedDate: new Date()
};

export default Events;
