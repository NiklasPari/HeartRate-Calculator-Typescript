import React, { useState, useEffect } from "react"
import { Text,TextInput, View } from "react-native";

export default function Index() {

  const [age, setAge] = useState<string>("")
  const [Lower, setLower] = useState<number | null>(null)
  const [Upper, setUpper] = useState<number | null>(null)
 
  useEffect(() => {
    const ageNum = parseInt(age)
    if(!isNaN(ageNum)){
      setLower(Math.round((220 - ageNum) * 0.65))
      setUpper(Math.round((220 - ageNum) * 0.85))
  }else {
     setLower(0)
      setUpper(0)
    }
     }, [age])
    

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 26, fontWeight: "bold"}}>
        Heart Rate Limits Calculator
      </Text>
      <Text>Enter your age:</Text>
      <TextInput
       style={{ borderWidth: 1, width: "20%", padding: 10, marginVertical: 10 }}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
        />

      <Text>Lower limit: {Lower}</Text>
    <Text>Upper limit: {Upper}</Text>

    </View>
  )
}
