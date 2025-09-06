import { View, Text } from "react-native";
import { Link } from "expo-router";

const Index = () => {
  return (
  <View style={{backgroundColor: 'white', flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text style={{fontSize:30, fontWeight:700}}>Heya, Rucha this side!</Text>
    <Link href="/about">Go to about</Link>
    <Link href={"/info"}>Go to info</Link>
    <Link href="/contact">Go to contact</Link>
    <Link href="/contact/details">Go to details</Link>
    </View>
  );
}

export default Index;


// flex = used to fill the entire screen
// justifyContent = used to center vertically
// alignItems = used to center horizontally
// backgroundColor = used to set background color to white
// justifyContent is row wise in web dev and col wise in app dev  - so in app dev it is col wise by default
// justifyContent is col wise in web dev and row wise in app dev 
// alignItems is col wise in web dev and row wise in app dev
// camel case is used in app dev