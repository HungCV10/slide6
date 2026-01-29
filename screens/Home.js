import React from 'react'
import { Pressable, Text, View } from 'react-native'

const Home = ({navigation}) => {
    const tenNV = "Chu Văn Hưng"
    const sanPham = {
        maSP: "234",
        tenSP: "Samsung",
        giaSV: 23232
    }
  return (
    <View>
        <Text>Home screen</Text>
        <Pressable onPress={()=>navigation.navigate("Detail", [tenNV,sanPham])}>
            <Text>Đến màn chi tiết</Text>
        </Pressable>
    </View>
  )
}

export default Home