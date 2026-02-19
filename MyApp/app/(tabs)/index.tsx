import {Text, View, Image, StyleSheet, Button} from "react-native"
import {marketplaceItems} from "@/data/db"
import {MarketplaceItem} from "@/types/Mtype"
import {useRouter} from "expo-router"

export default function Index () {
const router = useRouter();

const ButtonPressed = () => {
router.push("/screen2");


}
  return (
    <View>
      {
        marketplaceItems.map((i:MarketplaceItem)=>{
          return(
            <View key = {i.id}>
              <Text>{i.title}</Text>
              <Text>{i.description}</Text>
               <Text>{i.price}</Text>
              <Text>{i.currency}</Text>
              <Image
  source={{ uri: i.image }}
  style={{ width: 150, height: 150 }}
/>
          <Button title = "Browse" onPress= {ButtonPressed}/>    
            </View>
          )
        })
      }
    </View>
  )
}

const Styles = StyleSheet.create({
  tabView:{

  }
})
