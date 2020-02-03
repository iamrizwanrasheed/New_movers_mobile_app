import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { companyAction } from "../../actions/Auth/companyAction";
import LoginCompanyScreen from "../../screens/Auth/LoginCompanyScreen";

const mapStateToProps = state => ({ company: state.company });
const mapDispatchToProps = dispatch => ({
  validationCompany: bindActionCreators(companyAction, dispatch)
});

const LoginCompanyContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(LoginCompanyScreen);

export default LoginCompanyContainer;
