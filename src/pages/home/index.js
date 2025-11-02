import React, { useCallback, useEffect, useState } from 'react'
import { View, StyleSheet, Text, Image, ScrollView } from 'react-native'
import TutorsBlock from './tutors-block'
import CategoriesGallery from './categories-gallery'
import HowItWorksGallery from './how-it-works'
import FaqBlock from './faq-block'
import { UserService } from '~/services/user-service'
import useAxios from '~/hooks/use-axios'
import { useSelector } from 'react-redux'

const Home = () => {
  const { userId, userRole } = useSelector((state) => state.appMain)
  const [userName, setUserName] = useState('')
  const getUserById = useCallback(
    () => UserService.getUserById(userId, userRole),
    [userId, userRole]
  )

  const onError = useCallback((e) => {
    console.error(e)
  }, [])

  const { response, loading } = useAxios({
    service: getUserById,
    fetchOnMount: true,
    onResponseError: onError
  })

  useEffect(() => {
    if (response && loading === false) {
      setUserName(response.firstName)
    }
  }, [response, loading])
  return (
    <ScrollView contentContainerStyle={styles.homeScreen}>
      <View style={styles.welcomeTextBlock}>
        <Image
          source={require('../../assets/home/3d_avatar_30.png')}
          style={styles.welcomeTextImage}
        />
        <Text style={styles.welcomeText}>Welcome, {userName}!</Text>
      </View>
      <TutorsBlock />
      <CategoriesGallery />
      <HowItWorksGallery />
      <FaqBlock />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  homeScreen: {
    padding: 20
  },
  welcomeTextBlock: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  welcomeTextImage: {
    width: 32,
    height: 32,
    marginRight: 10
  },
  welcomeText: {
    color: 'black',
    fontSize: 22
  }
})

export default Home
