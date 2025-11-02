import { StyleSheet, View, Text, Image } from 'react-native'

export default function HowItWorksSlide({ image, title, text }) {
  return (
    <View style={styles.slideBox}>
      <Image source={image} style={styles.icon} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  slideBox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 256,
    height: 232,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: '#C3C7CA',
    backgroundColor: '#F9FAFB',
    padding: 24
  },
  icon: {
    width: 64,
    height: 64,
    marginBottom: 8
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#142026',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 12,
    color: 'subtitle',
    textAlign: 'center'
  }
})
