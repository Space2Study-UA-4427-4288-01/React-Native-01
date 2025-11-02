import { View, Text, StyleSheet } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { PaperText } from '~/containers'

export default function CategorySlide({
  name,
  studNumber,
  icon,
  iconColor,
  iconBackground
}) {
  return (
    <View style={styles.slideBox}>
      <View style={[styles.slideIcon, { backgroundColor: iconBackground }]}>
        <MaterialIcons color={iconColor} name={icon} size={24} />
      </View>
      <View style={styles.slideTextBlock}>
        <PaperText variant='titleSmall'>{name}</PaperText>
        <Text>{studNumber}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  slideBox: {
    flexDirection: 'row',
    justifyContent: 'start',
    paddingVertical: 16,
    paddingLeft: 24,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.25,
    elevation: 4
  },
  slideIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginRight: 16
  },
  slideTextBlock: {
    flex: 1
  }
})
