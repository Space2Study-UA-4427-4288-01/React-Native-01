import { Text, View, StyleSheet } from 'react-native'

export default function AccordionContent({ text }) {
  return (
    <View style={styles.container}>
      {text.map((item, index) => (
        <View key={index} style={styles.listItem}>
          <Text style={styles.bullet}>{'\u2022'}</Text>
          <Text style={styles.itemText}>{item}</Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#E2E4E4',
    borderBottomEndRadius: 12,
    borderBottomStartRadius: 12,
    borderTopEndRadius: 12,
    zIndex: 0,
    position: 'relative'
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5
  },
  bullet: {
    fontSize: 14,
    marginRight: 10,
    color: '#43474A'
  },
  itemText: {
    fontSize: 14,
    flexShrink: 1,
    color: '#43474A'
  }
})
