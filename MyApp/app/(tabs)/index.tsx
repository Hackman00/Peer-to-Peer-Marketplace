import {Text, View, Image} from "react-native"
import {marketplaceItems} from "@/data/db"
import {MarketplaceItem} from "@/types/Mtype"
export default function Index () {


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
              
            </View>
          )
        })
      }
    </View>
  )
}
