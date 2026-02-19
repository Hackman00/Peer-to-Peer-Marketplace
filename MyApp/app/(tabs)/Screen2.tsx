import { View, Image, Text } from 'react-native'
import { marketplaceItems } from '@/data/db'
import { MarketplaceItem } from '@/types/Mtype'

export default function Screen2() {
    return (
        <View>
        {
            marketplaceItems.map((i:MarketplaceItem)=> {
                return(
                    <View key = {i.id}>
                        <Text>{i.postedAt}</Text>
                        <Image 
                        source={{ uri:i.image }}
                        style={{ width: 150, height: 250}}

                            />
                        <Text>{i.price}{i.currency}</Text> 
                        <Text>{i.description}</Text>



                        
                        
                    </View>
                )

            })
        }
        </View>
    )
}