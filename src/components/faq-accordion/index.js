import { useState } from 'react'
import AccordionItem from './accordion-item'
import { FAQ_ACTIVE_STATE, FAQ_SECTIONS } from '~/constants/home'

const FAQAccordion = () => {
  const [itemsState, setItemsState] = useState(FAQ_ACTIVE_STATE)
  const setActiveItem = (id) => {
    setItemsState((prevState) => {
      return prevState.map((item) => {
        if (item.id !== id) {
          return { ...item, isActive: true }
        } else {
          return { ...item, isActive: !item.isActive }
        }
      })
    })
  }
  return (
    <>
      {FAQ_SECTIONS.map((item) => (
        <AccordionItem
          isCollapsed={itemsState[item.id - 1].isActive}
          key={item.id}
          section={item}
          setActive={setActiveItem}
        />
      ))}
    </>
  )
}

export default FAQAccordion
