import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {statementAction} from '../../actions/Statement/statementAction';
import StatementScreen from '../../screens/Statement/StatementScreen';
import {movesAction} from "../../actions/Moves/movesAction";

const mapStateToProps = state => ({statement: state.statement});
const mapDispatchToProps = dispatch => ({
    fetchStatement: bindActionCreators(statementAction, dispatch),
});

const StatementContainer = connect(
    mapStateToProps,
    mapDispatchToProps,
)(StatementScreen);

export default StatementContainer;
