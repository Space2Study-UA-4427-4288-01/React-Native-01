import { Text, View, StyleSheet } from 'react-native'
import FAQAccordion from '~/components/faq-accordion'

export default function FaqBlock() {
  return (
    <View>
      <Text style={styles.title}>Frequently Asked Questions</Text>
      <Text style={styles.text}>
        Everything you need to know about tutoring journey
      </Text>
      <FAQAccordion />
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1B1C1C'
  },
  text: {
    textAlign: 'center',
    fontSize: 12,
    color: '#43474A',
    marginBottom: 16
  }
})
