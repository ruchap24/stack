import { View, Text } from 'react-native';
import { Link } from 'expo-router';


const contact =()=>{
    return(
        <View>
            <Text>contact info</Text>
            <Link href="/contact/details">Go to Details</Link>
        </View>
    );
}

export default contact;