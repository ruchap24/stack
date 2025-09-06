import { View, Text } from 'react-native'
import { Link } from 'expo-router'

const index = () => {
    return (
        <View>
            <Text>  
                Info Page
            </Text>
            <Link href="/">Go to Home</Link>
            <Link href="/about">Go to About</Link>
          
        </View>
    )
}

export default index;