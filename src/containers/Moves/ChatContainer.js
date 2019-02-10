import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { movesAction } from '../../actions/Moves/movesAction';
import ChatScreen from '../../screens/Moves/ChatScreen';

const mapStateToProps = state => ({ moves: state.moves });
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(movesAction, dispatch),
});

const ChatContainer = connect(
  mapStateToProps,
  mapDispatchToProps,
)(ChatScreen);

export default ChatContainer;
