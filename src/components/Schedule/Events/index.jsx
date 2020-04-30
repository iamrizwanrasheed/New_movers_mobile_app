/* eslint-disable react/jsx-indent */
/* eslint-disable operator-assignment */
/* eslint-disable radix */
/* eslint-disable no-nested-ternary */
import React, { useState } from "react";
import format from "date-fns/format";
import isSameDay from "date-fns/isSameDay";
import moment from "moment";
import PropTypes from "prop-types";

import { Dimensions, TouchableOpacity, Text, Toast, View } from "react-native";

import { useSelector, useDispatch } from "react-redux";

import {
  formatAMPM,
  convertHourAndDateForEvents
} from "../../../utils/helperFunction";

import {
  saveAvailableTime,
  deleteAvailableTime,
  getAvailableTime
} from "../../../api";
import { scheduleAvailableAction } from "../../../actions/Schedule/scheduleActions";
import Event from "../Event";

import ButtonTimePicker from "./ButtonTimePicker";
import ModalOptions from "./ModalOptions";
import Occupation from "./Occupation";
import styles, { CONTENT_OFFSET } from "./stylesNative";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");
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
  events,
  columns
}) => {
  const { showMoverTimeAvailable, allDates } = useSelector(
    state => state.schedule
  );
  const [showModal, setShowModal] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [selectDate, setSelectDate] = useState(new Date());
  const [typeSelected, setTypeSelected] = useState("");
  const [startOccupation, setStartOccupation] = useState("07:00 AM");
  const [stopOccupation, setStopOccupation] = useState("Time");

  const dispatch = useDispatch();

  function updateAvailableDates(dates, allDatesLocal) {
    let allFilteredDate = [];

    dates.forEach(date => {
      const filteredDate = allDatesLocal.filter(
        oneDate =>
          isSameDay(date, new Date(oneDate.start_time)) && !oneDate.available
      );
      allFilteredDate = [...allFilteredDate, ...filteredDate];
    });

    return allFilteredDate;
  }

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

  function closeModal() {
    setShowModal(false);
    setShowPicker(false);
  }

  function showModalDate(dateSelected, hourSelected) {
    const ampm = hourSelected >= 12 ? "PM" : "AM";
    let hours = parseInt(hourSelected);
    hours = hours % 12;
    hours = hours || 12; // the hour '0' should be '12'
    hours = hours <= 9 ? `0${hours}` : hours;

    setSelectDate(dateSelected);
    setStartOccupation(`${hours}:00 ${ampm}`);
    setShowModal(true);
  }

  async function saveAvailableTimeLocal(hourStart, hourStop) {
    const [day, month, year] = format(selectDate, "dd MM yyyy").split(" ");
    let dayConverted = parseInt(day);
    dayConverted = dayConverted <= 9 ? `0${dayConverted}` : `${dayConverted}`;

    const formatDate = `${year}-${month}-${dayConverted}`;

    const dateForSave = {
      start_time: `${formatDate} ${hourStart}`,
      end_time: `${formatDate} ${hourStop}`,
      available: false // default is false = unavailable
    };

    try {
      const response = await saveAvailableTime(dateForSave);

      if (response.data) {
        dispatch(scheduleAvailableAction());
      }
    } catch (err) {
      Toast.show({
        text: "An error ocurred trying to save the data!",
        duration: 3000,
        type: "error"
      });
    }
    closeModal();
  }

  function getDatePicker(type, date) {
    const hours = formatAMPM(date);

    setTypeSelected("");
    setShowPicker(false);
    setShowModal(true);

    if (type === "FROM") {
      setStartOccupation(hours);
    } else {
      setStopOccupation(hours);
    }
  }

  function cancelPicker() {
    setShowPicker(false);
    setShowModal(true);
  }

  function showPickerHiddenModal(type) {
    setTypeSelected(type);
    setShowModal(false);
    setShowPicker(true);
  }

  function allDayToday() {
    setStartOccupation("07:00 AM");
    setStopOccupation("05:00 PM");
  }

  async function deleteItem(occupation) {
    try {
      deleteAvailableTime(occupation.id);
      getAvailableTime();
      closeModal();
    } catch (err) {
      Toast.show({
        text: "An error ocurred trying to delete the data!",
        duration: 3000,
        type: "error"
      });
    }
  }

  const sortedEvents = sortEventByDates();
  const occupations = updateAvailableDates(columns, allDates);

  let totalEvents = getEventsByNumberOfDays(sortedEvents);

  totalEvents = getEventsWithPosition(totalEvents);

  return (
    <View style={styles.container}>
      <View style={styles.events}>
        {totalEvents.map((eventsInSection, sectionIndex) => (
          <View
            key={`total-events${sectionIndex * Math.random()}`}
            style={styles.event}
          />
        ))}
      </View>

      {times.map((time, indexTime) => {
        const hourString = time === "" ? times[indexTime - 1] : time;
        let [hour] = hourString.split(":");
        hour = time === "" ? parseInt(hour) + 0.5 : parseInt(hour);

        return (
          <View
            key={`time-event${time}${Math.random()}`}
            style={styles.timeRow}
          >
            <View style={styles.timeLabelLine} />
            <View style={styles.events}>
              {totalEvents.map((eventsInSection, sectionIndex) => (
                <View
                  key={`total-events${sectionIndex * Math.random()}`}
                  style={{
                    ...styles.event,
                    borderLeftWidth: 0,
                    position: "relative"
                  }}
                >
                  <TouchableOpacity
                    style={styles.event}
                    onPress={() =>
                      showMoverTimeAvailable
                        ? showModalDate(columns[sectionIndex], hour)
                        : {}
                    }
                  >
                    <View>
                      {eventsInSection && eventsInSection.length > 0
                        ? eventsInSection.map(item => {
                            const start = new Date(
                              item.data.startDate
                            ).getHours();
                            const stop = new Date(item.data.endDate).getHours();

                            if (
                              !showMoverTimeAvailable &&
                              stop >= hour &&
                              hour >= start
                            ) {
                              return (
                                <TouchableOpacity
                                  key={`${Math.random()}`}
                                  onPress={() => onEventPressLocal(item.data)}
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    backgroundColor: "#fff", // item.data.color,
                                    flexWrap: "nowrap",
                                    borderColor: "#4285f4",
                                    borderWidth: 2,
                                    borderTopWidth: start === hour ? 2 : 0,
                                    borderBottomWidth: stop === hour ? 2 : 0,
                                    borderTopLeftRadius:
                                      start === hour ? 10 : 0,
                                    borderTopRightRadius:
                                      start === hour ? 10 : 0,
                                    borderBottomLeftRadius:
                                      stop === hour ? 10 : 0,
                                    borderBottomRightRadius:
                                      stop === hour ? 10 : 0
                                  }}
                                >
                                  {hour === start ? (
                                    <Text style={styles.textDescription}>
                                      {item.data.description}
                                    </Text>
                                  ) : null}
                                </TouchableOpacity>
                              );
                            }

                            if (occupations && occupations.length > 0) {
                              occupations.map(occupation => {
                                const currentDate = new Date(
                                  columns[sectionIndex]
                                );

                                const [
                                  occupationDate,
                                  startOccupationCompare,
                                  stopOccupationCompare
                                ] = convertHourAndDateForEvents(occupation);

                                if (
                                  hour >= startOccupationCompare &&
                                  stopOccupationCompare > hour &&
                                  currentDate.getDate() ===
                                    occupationDate.getDate() &&
                                  currentDate.getMonth() ===
                                    occupationDate.getMonth() &&
                                  !occupation.available
                                ) {
                                  return (
                                    <Occupation
                                      occupation={occupation}
                                      showMoverTimeAvailable={
                                        showMoverTimeAvailable
                                      }
                                      startOccupationCompare={
                                        startOccupationCompare
                                      }
                                      stopOccupationCompare={
                                        stopOccupationCompare
                                      }
                                      hour={hour}
                                      deleteItem={deleteItem}
                                    />
                                  );
                                }

                                return null;
                              });
                            }

                            return null;
                          })
                        : occupations && occupations.length > 0
                        ? occupations.map(occupation => {
                            const currentDate = new Date(columns[sectionIndex]);

                            const [
                              occupationDate,
                              startOccupationCompare,
                              stopOccupationCompare
                            ] = convertHourAndDateForEvents(occupation);

                            if (
                              hour >= startOccupationCompare &&
                              stopOccupationCompare > hour &&
                              currentDate.getDate() ===
                                occupationDate.getDate() &&
                              currentDate.getMonth() ===
                                occupationDate.getMonth()
                            ) {
                              return (
                                <Occupation
                                  key={`${Math.random()}`}
                                  occupation={occupation}
                                  showMoverTimeAvailable={
                                    showMoverTimeAvailable
                                  }
                                  startOccupationCompare={
                                    startOccupationCompare
                                  }
                                  stopOccupationCompare={stopOccupationCompare}
                                  hour={hour}
                                  deleteItem={deleteItem}
                                />
                              );
                            }

                            return null;
                          })
                        : null}
                    </View>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        );
      })}

      {!showModal && showPicker && typeSelected === "FROM" ? (
        <ButtonTimePicker
          title="FROM"
          getDatePicker={getDatePicker}
          cancel={cancelPicker}
          showPicker={!showModal && showPicker && typeSelected === "FROM"}
          value={startOccupation}
        />
      ) : null}

      {!showModal && showPicker && typeSelected === "TO" ? (
        <ButtonTimePicker
          title="TO"
          getDatePicker={getDatePicker}
          cancel={cancelPicker}
          showPicker={!showModal && showPicker && typeSelected === "TO"}
          value={stopOccupation}
        />
      ) : null}

      <ModalOptions
        showModal={showModal}
        screenHeight={screenHeight}
        // available_type={available_type}
        // set_available_type={set_available_type}
        allDayToday={allDayToday}
        startOccupation={startOccupation}
        showPickerHiddenModal={showPickerHiddenModal}
        stopOccupation={stopOccupation}
        closeModal={closeModal}
        saveAvailableTimeLocal={saveAvailableTimeLocal}
      />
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
