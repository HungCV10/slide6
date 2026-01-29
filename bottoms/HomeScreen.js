import React, { useEffect, useState } from 'react'
import { View, Text } from 'react-native'
import axios from 'axios'

const HomeScreen = () => {

    const [list, setList] = useState(null)
    const apiUrl = "http://10.82.2.88:3000/product"

    useEffect(()=>{
        getList()
    },[])
    const getList =async()=>{
        try {
            const res = await axios.get(apiUrl)
            console.log(res.data)
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <View><Text>Home Screen</Text></View>
  )
}

export default HomeScreen