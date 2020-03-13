import React from "react";
import { useDispatch, useSelector } from "react-redux";
import StatementScreen from "../../screens/Statement/StatementSaga";

import { Creators as statementActions } from "../../store/ducks/statement";

function Statement({ navigation }) {
  const { statement } = useSelector(state => state);
  const dispatch = useDispatch();

  return (
    <StatementScreen
      fetchStatement={statementActions.statement_request}
      dispatch={dispatch}
      statement={statement}
      actionsProps={statementActions}
      navigation={navigation}
    />
  );
}

Statement.navigationOptions = () => ({
  headerShown: false
});

export default Statement;

// import { connect } from "react-redux";
// import { bindActionCreators } from "redux";
// import { statementAction } from "../../actions/Statement/statementAction";
// import StatementScreen from "../../screens/Statement/StatementScreen";

// const mapStateToProps = state => ({ statement: state.statement });
// const mapDispatchToProps = dispatch => ({
//   fetchStatement: bindActionCreators(statementAction, dispatch)
// });

// const StatementContainer = connect(
//   mapStateToProps,
//   mapDispatchToProps
// )(StatementScreen);

// export default StatementContainer;

// import { Container } from './styles';
