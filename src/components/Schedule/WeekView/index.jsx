/* eslint-disable camelcase */
import React, { useState, useEffect } from "react"; // useRef
import PropTypes from "prop-types";
import moment from "moment";

import {
  Dimensions,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View
  // Animated
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { Root } from "native-base";
import { useSelector, useDispatch } from "react-redux";

import { setLocale } from "../../../utils/schedule/utils";
import { showAvailabilityMoverTime } from "../../../actions/Schedule/scheduleActions";

import Events from "../Events";
import Header from "../Header/Header";

import styles from "./stylesNative";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const TIME_LABELS_COUNT = 17;

const WeekView = ({
  onSwipePrev,
  onSwipeNext,
  events,
  selectedDate,
  numberOfDays,
  onEventPress,
  headerStyle,
  formatDateHeader,
  locale
}) => {
  const [currentMoment, setCurrentMoment] = useState(
    selectedDate || new Date()
  );
  const [loading, setLoading] = useState(false);

  const { showMoverTimeAvailable, loadingAvailable } = useSelector(
    state => state.schedule
  );
  const dispatch = useDispatch();

  let calendar = null;

  useEffect(() => {
    setLoading(loadingAvailable);
  }, [loadingAvailable]);

  useEffect(() => {
    if (selectedDate) {
      setCurrentMoment(selectedDate);
    }
    setLocale(locale);
  }, [selectedDate]);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (calendar !== null) {
        calendar.scrollTo({
          y: 0,
          x: 2 * (SCREEN_WIDTH - 60),
          animated: false
        });
      }
    });
  });

  function generateTimes() {
    const times = [];
    for (let i = 7; i <= TIME_LABELS_COUNT; i += 1) {
      const hour = i <= 9 ? `0${i}` : `${i}`;
      const completeHour = `${hour}:00`;
      const completeHourHalf = ``; // ${hour}:30

      if (i >= 24) {
        const hourly = i - 24;
        const hourEarlyMorning = `0${hourly}:00`;
        const hourEM = ``; // 0${hourly}:30
        times.push(hourEarlyMorning);
        times.push(hourEM);
      } else {
        times.push(completeHour);
        times.push(completeHourHalf);
      }
    }
    return times;
  }

  const times = generateTimes();

  function scrollEnded(event) {
    const {
      nativeEvent: { contentOffset, contentSize }
    } = event;
    const { x: position } = contentOffset;
    const { width: innerWidth } = contentSize;
    const newPage = (position / innerWidth) * 5;

    requestAnimationFrame(() => {
      const newMoment = moment(currentMoment)
        .add((newPage - 2) * numberOfDays, "d")
        .toDate();

      setCurrentMoment(newMoment);

      if (newPage < 2) {
        if (onSwipePrev) {
          onSwipePrev(newMoment);
        }
      } else if (newPage > 2) {
        if (onSwipeNext) {
          onSwipeNext(newMoment);
        }
      }
    });

    setLoading(false);
  }

  function scrollViewRef(ref) {
    calendar = ref;
  }

  function prepareDates() {
    const dates = [];
    for (let i = -2; i < 3; i += 1) {
      const date = moment(currentMoment).add(numberOfDays * i, "d");
      dates.push(date);
    }
    return dates;
  }

  const getColumns = (numberOfDaysLocale, selectedDateLocale) => {
    const columns = [];
    let initial = 0;
    if (numberOfDaysLocale === 7) {
      initial = 1;
      initial -= moment().isoWeekday();
    }
    for (let i = initial; i < numberOfDaysLocale + initial; i += 1) {
      let date = moment(selectedDateLocale);
      date = date.add(i, "d");
      columns.push(date.toDate());
    }
    return columns;
  };

  const dates = prepareDates();
  const columns = getColumns(numberOfDays, currentMoment);

  return (
    <Root>
      <View style={styles.container}>
        <View style={styles.header}>
          <Header
            style={headerStyle}
            formatDate={formatDateHeader}
            selectedDate={currentMoment}
            numberOfDays={numberOfDays}
            columns={columns}
          />
        </View>

        <ScrollView>
          <View style={styles.scrollViewContent}>
            <View style={styles.timeColumn}>
              {times.map(time => (
                <View key={`time-${Math.random()}`} style={styles.timeLabel}>
                  <Text style={styles.timeText}>
                    {time === "" || time === "7:00" ? "" : time}
                  </Text>
                </View>
              ))}
            </View>

            <ScrollView
              horizontal
              pagingEnabled
              automaticallyAdjustContentInsets={false}
              onMomentumScrollEnd={scrollEnded}
              onMomentumScrollBegin={() => setLoading(true)}
              ref={scrollViewRef}
            >
              <Modal animationType="fade" transparent visible={loading}>
                <View
                  style={{
                    marginTop: 300,
                    alignItems: "center",
                    flex: 1
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      flex: 1,
                      color: "#666"
                    }}
                  >
                    Loading...
                  </Text>
                </View>
              </Modal>
              {dates.map(date => (
                <View
                  key={`week-${date}`}
                  style={{
                    flex: 1,
                    width: SCREEN_WIDTH - 60,
                    opacity: loading ? 0 : 1
                  }}
                >
                  <Events
                    key={date}
                    times={times}
                    selectedDate={date.toDate()}
                    numberOfDays={numberOfDays}
                    onEventPress={onEventPress}
                    events={events}
                    columns={columns}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        </ScrollView>

        {showMoverTimeAvailable ? (
          <TouchableOpacity
            onPress={() =>
              dispatch(showAvailabilityMoverTime(!showMoverTimeAvailable))
            }
            style={{
              position: "absolute",
              bottom: 10,
              left: "25%",
              height: 50,
              borderRadius: 50,
              backgroundColor: "#fff",
              borderColor: "#4285f4",
              borderWidth: 2,
              paddingLeft: 10,
              paddingRight: 10,
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center"
              }}
            >
              <Text
                style={{
                  color: "#666666",
                  fontSize: 14,
                  fontWeight: "600",
                  paddingLeft: 16
                }}
              >
                TAP TO MARK UNAVAILABLE
              </Text>
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#666",
                  borderRadius: 20 / 2,
                  width: 20,
                  marginLeft: 10,
                  color: "#fff",
                  fontSize: 10
                }}
              >
                <FontAwesome5 name="times" color="#fff" />
              </View>
            </View>
          </TouchableOpacity>
        ) : null}
      </View>
    </Root>
  );
};

WeekView.propTypes = {
  events: Events.propTypes.events,
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  // onSwipeNext: PropTypes.func,
  // onSwipePrev: PropTypes.func,
  // formatDateHeader: PropTypes.string,
  // onEventPress: PropTypes.func,
  // headerStyle: PropTypes.object,
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  locale: PropTypes.string
};

WeekView.defaultProps = {
  events: [],
  locale: "en"
};

export default WeekView;
