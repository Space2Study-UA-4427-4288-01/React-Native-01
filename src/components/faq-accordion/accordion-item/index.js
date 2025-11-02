import { Pressable, StyleSheet, View } from 'react-native'
import AccordionTitle from '../accordion-title'
import Collapsible from 'react-native-collapsible'
import AccordionContent from '../accordion-content/AccordionContent'

export default function AccordionItem({ section, isCollapsed, setActive }) {
  const hadleExpand = () => {
    setActive(section.id)
  }
  return (
    <View style={styles.item}>
      <Pressable onPress={hadleExpand} style={styles.title}>
        <AccordionTitle collapsed={isCollapsed} text={section.title} />
      </Pressable>
      <Collapsible collapsed={isCollapsed}>
        <AccordionContent text={section.content} />
      </Collapsible>
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    zIndex: 1
  },
  item: {
    marginBottom: 16
  }
})
