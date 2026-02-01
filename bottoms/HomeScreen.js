import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TextInput, Pressable, Alert } from 'react-native'
import axios from 'axios'

const HomeScreen = () => {

    const [list, setList] = useState(null)
    const apiUrl = "http://10.82.1.45:3000/product"

    // thêm
    const [tenSp, setTenSp] = useState("")
    const [giaSp, setGiaSp] = useState("")

    useEffect(()=>{
        getList()
    },[])
    // hàm hiển thị
    const getList =async()=>{
        try {
            const res = await axios.get(apiUrl)
            setList(res.data)
            console.log(list)
        } catch (error) {
            console.log(error)
        }
    }
    //hàm thêm dữ liệu
    const addSP = async () =>{
        try {
            await axios.post(apiUrl, {
               name: tenSp,
                price: Number(giaSp)
            })
            Alert.alert("thêm thành công")
            getList()
        } catch (error) {
            console.log(error)
        }
    }

    const renderItem = ({item})=>{
        return(
            <View>
                <Text>Ten: {item.name}</Text>
                <Text>Giá: {item.price}</Text>
                <Text>-------------------------------</Text>
            </View>
        )
    }
  return (
    <View><Text>Home Screen</Text>
    
        <TextInput placeholder='Tên SP: ' onChangeText={(text)=>setTenSp(text)}></TextInput>
        <TextInput placeholder='Giá SP: ' onChangeText={(text)=>setGiaSp(text)}></TextInput>
        <Pressable onPress={()=>addSP()}><Text>Thêm</Text></Pressable>
        <FlatList
           data={list}
            renderItem={renderItem}
            keyExtractor={item=>item.id.toString()}
        >
        </FlatList>
    </View>
  )
}

export default HomeScreen