import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { loginAction } from "../../actions/Auth/loginAction";
import LoginScreen from "../../screens/Auth/LoginScreen";

const mapStateToProps = state => ({ login: state.login });
const mapDispatchToProps = dispatch => ({
  signIn: bindActionCreators(loginAction, dispatch)
});

const LoginContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(LoginScreen);

export default LoginContainer;
