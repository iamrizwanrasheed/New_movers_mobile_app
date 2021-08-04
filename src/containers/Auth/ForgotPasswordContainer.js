import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { resetPasswordAction } from "../../actions/Auth/forgotPasswordAction"
import ForgotPasswordScreen from "../../screens/Auth/ForgotPasswordScreen"

const mapStateToProps = state => ({ send_password_email: state.send_password_email });
const mapDispatchToProps = dispatch => ({
  passwordRecovery: bindActionCreators( resetPasswordAction , dispatch)
});

const ForgotPasswordContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(ForgotPasswordScreen);

export default ForgotPasswordContainer;
