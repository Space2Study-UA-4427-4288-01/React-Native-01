import React, { useState, useRef } from 'react'
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  ScrollView,
  TouchableOpacity
} from 'react-native'
import HowItWorksSlide from '~/components/how-it-works-slide'
import { HOW_IT_WORKS_SLIDES } from '~/constants/home'

const { width } = Dimensions.get('window')
const images = [
  require('../../../assets/home/icons/edit_64px.png'),
  require('../../../assets/home/icons/file_64px.png'),
  require('../../../assets/home/icons/user_64px.png'),
  require('../../../assets/home/icons/sut_64px.png')
]

export default function HowItWorksGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollRef = useRef(null)
  const onScroll = (event) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width
    const index = event.nativeEvent.contentOffset.x / slideSize
    const roundIndex = Math.round(index)
    setActiveIndex(roundIndex)
  }
  return (
    <>
      <Text style={styles.title}>How it works?</Text>
      <Text style={styles.subtitle}>
        4 steps to easy tutoring with Space2Study
      </Text>
      <View style={styles.wrapper}>
        <ScrollView
          horizontal
          onMomentumScrollEnd={onScroll}
          pagingEnabled
          ref={scrollRef}
          scrollEventThrottle={200}
          showsHorizontalScrollIndicator={false}
          //snapToInterval={286}
          style={styles.scrollView}
        >
          {HOW_IT_WORKS_SLIDES.map((slide) => (
            <View key={slide.id} style={styles.slideWrapper}>
              <HowItWorksSlide
                image={images[slide.id - 1]}
                text={slide.text}
                title={slide.title}
              />
            </View>
          ))}
        </ScrollView>
        <View style={styles.dotsRow}>
          {HOW_IT_WORKS_SLIDES.map((slide, idx) => (
            <TouchableOpacity
              key={slide.id}
              onPress={() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({ x: idx * width, animated: true })
                }
                setActiveIndex(idx)
              }}
            >
              <View
                style={[styles.dot, activeIndex === idx && styles.dotActive]}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1B1C1C'
  },
  subtitle: {
    fontSize: 12,
    color: '#43474A',
    textAlign: 'center',
    marginBottom: 24
  },
  wrapper: {
    alignItems: 'center'
  },
  scrollView: {
    width: width
  },
  slideWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: width
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#B0BEC5',
    marginHorizontal: 6
  },
  dotActive: {
    backgroundColor: '#37474F',
    width: 10,
    height: 10
  }
})
