import React from "react";
import {
    KeyboardAvoidingView,
    View,Image,Text,TouchableOpacity
  } from "react-native";
  import { MaterialCommunityIcons } from "@expo/vector-icons";
  import { Content, Form, Item, Input, Picker,Button,Segment,Label, Icon ,Textarea} from "native-base";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import styles from "./styles";
import {
  ContainerReviewSection,
  ContentValuesReviewLocation,
  TextAddress,
  ContentLoadingData,
  LoadingDataTouchableOpacity,
  // TextLoadingData,
  TextForButtonBlue,
  TextAddressLink
} from "./styles";
import {
  TextField,
  FilledTextField,
  OutlinedTextField,
} from 'react-native-material-textfield';
import { Dropdown } from 'react-native-material-dropdown';
export default class Review extends React.Component {
    constructor(props) {
      super(props);
      this.state={
        moveTypeAlertImportance:'',
        rating:this.props.Review.review_rating,
        status:this.props.Review.review_status,
        type:'',
        ReviewAlert:'',
        Review:this.props.Review.review_text,
        ReviewLink:this.props.Review.review_link,
        Notes:this.props.Review.review_response
      }
    }
    EditReview=(item)=>{
      console.log(item,'testhere');
      this.props.editshowsave('Review',true,item);
    }
    onChangeRating=(val)=>{

      this.props.Review.review_rating=val;
      console.log(this.props.Review);
      this.setState({rating:val});
      this.EditReview(this.props.Review);
    }
    onChangeStatus=(val)=>{
      this.props.Review.review_status=val;
      console.log(this.props.Review);
      this.setState({status:val});
      this.EditReview(this.props.Review);
    }
    onChangeReviewLink=(val)=>{
      this.props.Review.review_link=val;
      console.log(this.props.Review);
      this.setState({ReviewLink:val});
      this.EditReview(this.props.Review);
    }
    onChangeReview=(val)=>{
      this.props.Review.review_text=val;
      console.log(this.props.Review);
      this.setState({Review:val});
      this.EditReview(this.props.Review);
    }
    onChangenotes=(val)=>{
      this.props.Review.review_response=val;
      console.log(this.props.Review);
      this.setState({Notes:val});
      this.EditReview(this.props.Review);
    }
    render() {
        return (
    <ContainerReviewSection>
        <KeyboardAvoidingView behavior="padding" >
       <Form >
         <View style={{flexDirection:'row',}}>
         <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
             <OutlinedTextField
                containerStyle={{marginTop:20}}
                Activ={true}
                labelTextStyle={{fontWeight:'600',fontFamily:'OpenSans-bold'}}
                labelFontSize={12}
                tintColor={'#666666'}
                baseColor={this.state.ReviewAlert?'#666666':'#cccccc'}
                fontSize={14}
                labelOffset={{y0:3,y1:-20,x0:0,x1:-10}}
                activeLineWidth={0}
                lineWidth={0}
                textColor='#444444'
                inputContainerStyle={{width:'100%',height:56.2,backgroundColor:'white',
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
              }}
              style={{height:25}}
                label='REVIEW ALERT'
                value={this.state.ReviewAlert}
                // onChangeText={text => onChangeName(text)}
              />
          
           </View>
           <View style={{flex:1,marginLeft:5}}>
           <Label style={{paddingLeft:5,marginBottom:3,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold',width:'100%',minHeight:16}}>{this.state.moveTypeAlertImportance?'ALERT STATUS':null}</Label>
           {/* <TouchableOpacity style={{ borderColor: "#cccccc",justifyContent:'center',
                borderWidth: 1,backgroundColor:'white',borderRadius:4,}}>
           <Picker
              mode="dropdown"
              placeholder="ALERT STATUS"
              placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
              textStyle={{ paddingLeft:12,color:'#444444',fontSize:14,}}
              style={{  height:56,width:'100%',backgroundColor:'white',borderRadius:4,paddingTop:0,paddingBottom:0,margin:0,
              }}
                selectedValue={this.state.moveTypeAlertImportance}
                // onValueChange={text => alertType(text)}
            >
              <Picker.Item label="Info" value="text_success" />
              <Picker.Item  label="Caution" value="text_warning" />
              <Picker.Item  label="Warning" value="text_danger" />
            </Picker>
            <FontAwesome5
            style={{position:'absolute',right:5}}
                  name="sort-down"
                  size={20}
                  color="#cccccc"
                />
                </TouchableOpacity> */}
                <Dropdown
                value={this.state.moveTypeAlertImportance}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="ALERT STATUS"
                placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
                textColor={'#444444'}
                data={ [{
                  value: 'text_success',
                  label: 'Info'
                }, {
                  value: 'text_warning',
                  label: 'Caution'
                }, {
                  value: 'text_danger',
                  label: 'Warning'
                }]}
                inputContainerStyle={{paddingLeft:7
                 }}
                labelHeight={15}
                pickerStyle={{borderBottomColor:'transparent',paddingLeft:8,borderWidth: 0}}
                dropdownOffset={{ top: 0,left:20}}
                containerStyle ={{ width:'100%',paddingLeft:5,height:56.2,backgroundColor:'white',
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
              }}
                // onChangeText={text => onChangeAlertimportant(text)}
                />
          </View>
          </View>
         <View style={{flexDirection:'row',}}>
           <View style={{flex:1}}>
           {/* <Label style={{paddingLeft:5,top:2,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold'}}>NOTES</Label> */}
            {/* <Item style={{marginLeft:0}}>
              <Textarea 
                rowSpan={3}
                placeholder=""
                style={styles.textArea}
                onChangeText={text => onChangeNotes(text)}
                // value={notes}
                placeholderTextColor="pink"
              />
            </Item> */}
             <OutlinedTextField
                containerStyle={{marginTop:20,}}
                labelTextStyle={{fontWeight:'600',fontFamily:'OpenSans-bold'}}
                labelFontSize={12}
                tintColor={'#666666'}
                baseColor={this.state.Notes?'#666666':'#cccccc'}
                fontSize={14}
                labelOffset={{y0:20,y1:-20,x0:0,x1:-10}}
                activeLineWidth={0}
                lineWidth={0}
                textColor='#444444'
                multiline={true}
                inputContainerStyle={{width:'100%',height:100,backgroundColor:'white',
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
              }}
                style={{height:100}}

                label='NOTES'
                value={this.state.Notes}
                onChangeText={text => this.onChangenotes(text)}
              />
           </View>
         </View>
         <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'#ccc',paddingBottom:10,paddingTop:10,marginBottom:10}}>
         <MaterialCommunityIcons name="heart" size={18} style={{color:'#aaa'}} />
          <Text style={{paddingLeft:10}}>External Review</Text>
        </View>
        <View style={{flexDirection:'row',marginBottom:5}}>
        {/* <View style={{flex:1}}>
           <Label style={{paddingLeft:5,marginBottom:3,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold',width:'100%',minHeight:16}}>{this.state.type?'TYPE':null}</Label>
              <Dropdown
                value={this.state.type}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="TYPE"
                placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
                textColor={'#444444'}
                data={ [{
                  value: 'Facebook',
                  label: 'Facebook'
                }, {
                  value: 'Google',
                  label: 'Google'
                }, {
                  value: 'Yelp',
                  label: 'Yelp'
                }
                , {
                  value: 'BBB',
                  label: 'BBB'
                }
                , {
                  value: 'Home Stars',
                  label: 'Home Stars'
                }
                , {
                  value: 'Internal',
                  label: 'Internal'
                }
                , {
                  value: 'Email Response',
                  label: 'Email Response'
                }]}
                inputContainerStyle={{paddingLeft:7
                 }}
                labelHeight={15}
                pickerStyle={{borderBottomColor:'transparent',paddingLeft:8,borderWidth: 0}}
                dropdownOffset={{ top: 0,left:20}}
                containerStyle ={{ width:'100%',paddingLeft:5,height:56.2,backgroundColor:'white',
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
              }}
                // onChangeText={text => onChangeAlertimportant(text)}
                />
          </View> */}
          <View style={{flex:1,marginLeft:5}}>
           <Label style={{paddingLeft:5,marginBottom:3,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold',width:'100%',minHeight:16}}>{this.state.status?'STATUS':null}</Label>
           {/* <TouchableOpacity style={{ borderColor: "#cccccc",justifyContent:'center',
                borderWidth: 1,backgroundColor:'white',borderRadius:4,}}>
           <Picker
              mode="dropdown"
              placeholder="STATUS"
              placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
              textStyle={{ paddingLeft:12,color:'#444444',fontSize:14,}}
              style={{  height:56,width:'100%',backgroundColor:'white',borderRadius:4,paddingTop:0,paddingBottom:0,margin:0,
              }}
                selectedValue={this.state.status}
                // onValueChange={text => alertType(text)}
            >
              <Picker.Item label="Positive" value="Positive" />
              <Picker.Item  label="Negative" value="Negative" />
              <Picker.Item  label="Pending" value="Pending" />
              <Picker.Item  label="Resolved" value="Resolved" />
              <Picker.Item  label="Complaint" value="Complaint" />
            </Picker>
            <FontAwesome5
            style={{position:'absolute',right:5}}
                  name="sort-down"
                  size={20}
                  color="#cccccc"
                />
            </TouchableOpacity> */}
              <Dropdown
                value={this.state.status}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="STATUS"
                placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
                textColor={'#444444'}
                data={ [{
                  value: 'Positive',
                  label: 'Positive'
                }, {
                  value: 'Negative',
                  label: 'Negative'
                }, {
                  value: 'Pending',
                  label: 'Pending'
                }
                , {
                  value: 'Resolved',
                  label: 'Resolved'
                }
                , {
                  value: 'Complaint',
                  label: 'Complaint'
                }
                ]}
                inputContainerStyle={{paddingLeft:7
                 }}
                labelHeight={15}
                pickerStyle={{borderBottomColor:'transparent',paddingLeft:8,borderWidth: 0}}
                dropdownOffset={{ top: 0,left:20}}
                containerStyle ={{ width:'100%',paddingLeft:5,height:56.2,backgroundColor:'white',
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
              }}
                onChangeText={text => this.onChangeStatus(text)}
                />
          </View>
          <View style={{flex:1,marginLeft:5}}>
           <Label style={{paddingLeft:5,marginBottom:3,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold',width:'100%',minHeight:16}}>{this.state.rating?'RATING':null}</Label>
           {/* <TouchableOpacity style={{ borderColor: "#cccccc",justifyContent:'center',
                borderWidth: 1,backgroundColor:'white',borderRadius:4,}}>
           <Picker
              mode="dropdown"
              placeholder="RATING"
              placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
              textStyle={{ paddingLeft:12,color:'#444444',fontSize:14,}}
              style={{  height:56,width:'100%',backgroundColor:'white',borderRadius:4,paddingTop:0,paddingBottom:0,margin:0,
              }}
                selectedValue={this.state.rating}
                // onValueChange={text => alertType(text)}
            >
              <Picker.Item label="1 Star" value="1 Star" />
              <Picker.Item  label="2 Star" value="2 Star" />
              <Picker.Item  label="3 Star" value="3 Star" />
              <Picker.Item  label="4 Star" value="4 Star" />
              <Picker.Item  label="5 Star" value="5 Star" />
              <Picker.Item  label="1/10" value="1/10" />
              <Picker.Item  label="2/10" value="2/10" />
              <Picker.Item  label="3/10" value="3/10" /> 
              <Picker.Item  label="4/10" value="4/10" />
              <Picker.Item  label="5/10" value="5/10" />
              <Picker.Item  label="6/10" value="6/10" />
              <Picker.Item  label="7/10" value="7/10" />
              <Picker.Item  label="8/10" value="8/10" />
              <Picker.Item  label="9/10" value="9/10" />
              <Picker.Item  label="10/10" value="10/10" />
            </Picker>
            <FontAwesome5
            style={{position:'absolute',right:5}}
                  name="sort-down"
                  size={20}
                  color="#cccccc"
                />
            </TouchableOpacity> */}

             <Dropdown
                value={this.state.rating}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="RATING"
                placeholderStyle={{ color: "#cccccc",fontFamily:'OpenSans-bold',fontSize:14,}}
                textColor={'#444444'}
                data={ [{
                  value: '1 Star',
                  label: '1 Star'
                }, {
                  value: '2 Star',
                  label: '2 Star'
                }, {
                  value: '3 Star',
                  label: '3 Star'
                }
                , {
                  value: '4 Star',
                  label: '4 Star'
                }
                , {
                  value: '5 Star',
                  label: '5 Star'
                }
                , {
                  value: '1/10',
                  label: '1/10'
                }
                , {
                  value: '2/10',
                  label: '2/10'
                }
                , {
                  value: '3/10',
                  label: '3/10'
                }
                , {
                  value: '4/10',
                  label: '4/10'
                }, {
                  value: '5/10',
                  label: '5/10'
                }, {
                  value: '6/10',
                  label: '6/10'
                }, {
                  value: '7/10',
                  label: '7/10'
                }, {
                  value: '8/10',
                  label: '8/10'
                }, {
                  value: '9/10',
                  label: '9/10'
                }, {
                  value: '10/10',
                  label: '10/10'
                }
                ]}
                inputContainerStyle={{paddingLeft:7
                 }}
                labelHeight={15}
                pickerStyle={{borderBottomColor:'transparent',paddingLeft:8,borderWidth: 0}}
                dropdownOffset={{ top: 0,left:20}}
                containerStyle ={{ width:'100%',paddingLeft:5,height:56.2,backgroundColor:'white',
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
              }}
                onChangeText={text => this.onChangeRating(text)}
                />
          </View>
          </View>
          <View style={{flexDirection:'row',marginBottom:10}}>
         <View style={{flex:1,marginRight:5,justifyContent:'center',alignItems:'center'}}>
            {/* <Item floatingLabel style={{
              marginLeft:0 ,
              borderTopWidth: 1,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              backgroundColor:'white', 
               borderColor: "#cccccc",
              justifyContent:'center',
              alignItems:'center',
              borderWidth: 1,
              fontSize:13,
              borderRadius:4,
              height:56.2}}>
            <Label style={{paddingLeft:5,top:5,lineHeight: 7,marginTop:-1,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold'}}>REVIEW</Label>
              <Input
                caretHidden
                autoCapitalize="none"
                autoCorrect={false}
                placeholder=""
                style={styles.textInput}
                onChangeText={text => onChangeAlert(text)}
                // value={moveTypeAlert}
                placeholderTextColor='pink'
                
              />
            </Item> */}
             <OutlinedTextField
            containerStyle={{marginTop:20}}
            Activ={true}
            labelTextStyle={{fontWeight:'600',fontFamily:'OpenSans-bold'}}
            labelFontSize={12}
            tintColor={'#666666'}
            baseColor={this.state.Review?'#666666':'#cccccc'}
            fontSize={14}
            labelOffset={{y0:3,y1:-20,x0:0,x1:-10}}
            activeLineWidth={0}
            lineWidth={0}
            textColor='#444444'
            inputContainerStyle={{width:'100%',height:56.2,backgroundColor:'white',
            borderWidth: 1,
            borderRadius:4,
            borderColor: "#cccccc",
          }}
          style={{height:25}}
            label='REVIEW'
            value={this.state.Review}
            onChangeText={text => this.onChangeReview(text)}
          />
          
           </View>
         <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
            {/* <Item floatingLabel style={{
              marginLeft:0 ,
              borderTopWidth: 1,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              backgroundColor:'white', 
               borderColor: "#cccccc",
              justifyContent:'center',
              alignItems:'center',
              borderWidth: 1,
              fontSize:13,
              borderRadius:4,
              height:56.2}}>
            <Label style={{paddingLeft:5,top:5,lineHeight: 7,marginTop:-1,color: '#666666',fontSize:12,fontWeight:'600',fontFamily:'OpenSans-bold'}}>REVIEW LINK</Label>
              <Input
                caretHidden
                autoCapitalize="none"
                autoCorrect={false}
                placeholder=""
                style={styles.textInput}
                onChangeText={text => onChangeAlert(text)}
                // value={moveTypeAlert}
                placeholderTextColor='pink'
                
              />
            </Item> */}
             <OutlinedTextField
            containerStyle={{marginTop:20}}
            Activ={true}
            labelTextStyle={{fontWeight:'600',fontFamily:'OpenSans-bold'}}
            labelFontSize={12}
            tintColor={'#666666'}
            baseColor={this.state.ReviewLink?'#666666':'#cccccc'}
            fontSize={14}
            labelOffset={{y0:3,y1:-20,x0:0,x1:-10}}
            activeLineWidth={0}
            lineWidth={0}
            textColor='#444444'
            inputContainerStyle={{width:'100%',height:56.2,backgroundColor:'white',
            borderWidth: 1,
            borderRadius:4,
            borderColor: "#cccccc",
          }}
          style={{height:25}}
            label='REVIEW LINK'
            value={this.state.ReviewLink}
            onChangeText={text => this.onChangeReviewLink(text)}
          />
          
           </View>
           </View>
           {/* <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'#ccc',paddingBottom:10,paddingTop:10,marginBottom:5}}>
          <MaterialCommunityIcons name="thumb-up" size={18} style={{color:'#aaa'}} />
            <Text style={{paddingLeft:10}}>Bookamove Review</Text>
          </View> */}
         </Form>
         </KeyboardAvoidingView>
    </ContainerReviewSection>
        )}
}