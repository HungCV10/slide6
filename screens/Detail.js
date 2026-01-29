import React from 'react'
import { Pressable, Text, View } from 'react-native'

const Detail = ({route, navigation}) => {
    const [tenNV, sp] = route.params
  return (
    <View>
        <Text>Detail Screen</Text>
        <Text>Tên: {tenNV}</Text>
        <Text>Tên NV: {sp.tenSP}</Text>
        <Pressable onPress={()=>navigation.goBack()}>
            <Text>Quay lại Home</Text>
        </Pressable>
    </View>
  )
}

export default Detail