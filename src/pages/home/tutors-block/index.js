import {
  StyleSheet,
  View,
  ImageBackground,
  Pressable,
  Text
} from 'react-native'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'

export default function TutorsBlock() {
  const onPress = () => {
    console.log('arrow pressed')
  }
  return (
    <View style={styles.tutorsLinkCard}>
      <ImageBackground
        resizeMode='contain'
        source={require('../../../assets/home/num_3.png')}
        style={styles.backgroundImage}
      ></ImageBackground>
      <Text style={styles.BoldTitle}>Global Network of Tutors</Text>
      <Text style={styles.textDescription}>
        Choose and learn from the{'\n'}best on our platform.
      </Text>
      <Pressable onPress={onPress}>
        <MaterialCommunityIcons
          color='black'
          name='arrow-right-circle'
          size={40}
        />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  tutorsLinkCard: {
    height: 156,
    backgroundColor: '#E3FFFF',
    borderColor: '#C3C7CA',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 24,
    overflow: 'hidden',
    marginTop: 24,
    marginBottom: 24
  },
  backgroundImage: {
    width: 167,
    height: 137,
    position: 'absolute',
    bottom: 0,
    right: 0
  },
  BoldTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5
  },
  textDescription: {
    fontSize: 16,
    marginBottom: 10
  }
})
