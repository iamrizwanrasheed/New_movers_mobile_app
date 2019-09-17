import { connect } from 'react-redux';
import StatementScreen from '../../screens/Statement/StatementScreen';

const mapStateToProps = state => ({ moves: state.moves });

const StatementContainer = connect(
    mapStateToProps,
)(StatementScreen);

export default StatementContainer;
