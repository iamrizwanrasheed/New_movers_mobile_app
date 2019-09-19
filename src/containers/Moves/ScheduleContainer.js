import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { movesAction } from '../../actions/Moves/movesAction';
import ScheduleScreen from '../../screens/Moves/ScheduleScreen';

const mapStateToProps = state => ({ moves: state.moves });
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(movesAction, dispatch),
});

const ScheduleContainer = connect(
  mapStateToProps,
  mapDispatchToProps,
)(ScheduleScreen);

export default ScheduleContainer;
