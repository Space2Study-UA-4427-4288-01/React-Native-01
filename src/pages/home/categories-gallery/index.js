import React, { useState, useRef } from 'react'
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView
} from 'react-native'
import CategorySlide from '~/components/categorySlide'
import { CATEGORY_SLIDES } from '~/constants/home'

const { width } = Dimensions.get('window')

export default function CategoriesGallery() {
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
      <View style={styles.galleryTitle}>
        <Text style={styles.titleText}>Popular categories</Text>
        <View>
          <Pressable style={styles.showAllBtn}>
            <Text style={styles.showAllBtnText}>Show all</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.wrapper}>
        <ScrollView
          horizontal
          onScroll={onScroll}
          pagingEnabled
          ref={scrollRef}
          scrollEventThrottle={200}
          showsHorizontalScrollIndicator={false}
          style={styles.scrollView}
        >
          {CATEGORY_SLIDES.map((slide) => (
            <View key={slide.id} style={styles.slideWrapper}>
              <CategorySlide
                icon={slide.icon}
                iconBackground={slide.iconBackground}
                iconColor={slide.iconColor}
                name={slide.name}
                studNumber={slide.studNumber}
              />
            </View>
          ))}
        </ScrollView>
        <View style={styles.dotsRow}>
          {CATEGORY_SLIDES.map((slide, idx) => (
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
  galleryTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  titleText: {
    fontSize: 14,
    color: '#43474A',
    fontWeight: 'bold'
  },
  showAllBtn: {
    paddingHorizontal: 16
  },
  showAllBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#142026'
  },
  wrapper: {
    alignItems: 'center'
  },
  scrollView: {
    width: width
  },
  slideWrapper: {
    paddingHorizontal: 20,
    paddingVertical: 10,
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
