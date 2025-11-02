import { View, Text, StyleSheet } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

export default function AccordionTitle({ text, collapsed }) {
  return (
    <View style={styles.card}>
      <Text>{text}</Text>
      {collapsed ? (
        <MaterialIcons color='black' name='arrow-drop-down' size={24} />
      ) : (
        <MaterialIcons color='black' name='arrow-drop-up' size={24} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 24,
    elevation: 4,
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
    position: 'relative'
  }
})
