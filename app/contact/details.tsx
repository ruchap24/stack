import { View, Text } from 'react-native'
import { Link } from 'expo-router'

const details = () => {
    return (
        <View>
            <Text>
                Made with Love by Rucha
            </Text>
                <Link href="/contact">Go to Contact</Link>
        </View>
    )
}

export default details;