import { ScrollView, StyleSheet, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FaIcon } from '@/components/fa-icon';
import { AppText as Text } from '@/components/app-text';

const servers = [
  { mode:'COMPETITIVE', title:'MIRAGE 5V5', map:'de_mirage', count:'10 / 10', ping:'18 ms', color:'#7e9dff', status:'ИГРА ИДЁТ' },
  { mode:'PUBLIC', title:'DUST2 CLASSIC', map:'de_dust2', count:'24 / 32', ping:'31 ms', color:'#ffca80', status:'ЕСТЬ МЕСТА' },
  { mode:'DEATHMATCH', title:'AIM TRAINING', map:'aim_redline', count:'16 / 20', ping:'42 ms', color:'#7e9dff', status:'ЕСТЬ МЕСТА' },
  { mode:'RETakes', title:'ANUBIS RETAKE', map:'de_anubis', count:'8 / 10', ping:'26 ms', color:'#ffca80', status:'ЕСТЬ МЕСТА' },
  { mode:'COMMUNITY', title:'COMMUNITY MIX', map:'de_inferno', count:'7 / 32', ping:'54 ms', color:'#7e9dff', status:'ЕСТЬ МЕСТА' },
];

export default function ServersScreen() {
  return <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.page}>
    <Text style={s.kicker}>neo　·　SERVER BROWSER</Text><Text style={s.title}>Найди свою игру</Text><Text style={s.sub}>Список сообщества · обновлено только что</Text>
    <View style={s.filters}><Text style={s.filterActive}>ВСЕ　05</Text><Text style={s.filter}>COMPETITIVE</Text><Text style={s.filter}>PUBLIC</Text></View>
    {servers.map((server) => <View style={s.card} key={server.title}><View style={s.cardTop}><View style={[s.marker,{backgroundColor:server.color}]}/><Text style={[s.mode,{color:server.color}]}>{server.mode.toUpperCase()}</Text><Text style={s.status}>{server.status}</Text></View><Text style={s.name}>{server.title}</Text><Text style={s.map}>{server.map}</Text><View style={s.bottom}><View style={s.metaItem}><FaIcon name="users" color="#b0b0b0" size={11}/><Text style={s.meta}>{server.count} игроков</Text></View><View style={s.metaItem}><FaIcon name="signal" color="#b0b0b0" size={11}/><Text style={s.meta}>{server.ping}</Text></View><Pressable style={[s.button,{backgroundColor:server.color}]}><Text style={s.buttonText}>ПОДКЛЮЧИТЬСЯ</Text><FaIcon name="arrow" color="#111111" size={10}/></Pressable></View></View>)}
    <Text style={s.note}>Список демонстрационный. Подключение появится после настройки игрового backend.</Text>
  </ScrollView></SafeAreaView>;
}

const s=StyleSheet.create({safe:{flex:1,backgroundColor:'#111111'},page:{padding:22,paddingBottom:40,maxWidth:760,width:'100%',alignSelf:'center'},kicker:{color:'#7e9dff',fontSize:9,fontWeight:'900',letterSpacing:1.8,marginTop:16},title:{color:'#ffffff',fontSize:29,fontWeight:'900',marginTop:12},sub:{color:'#838383',fontSize:12,marginTop:5},filters:{flexDirection:'row',gap:18,alignItems:'center',marginTop:22,marginBottom:12,borderBottomWidth:1,borderColor:'#232323',paddingBottom:12},filterActive:{color:'#7e9dff',fontSize:9,fontWeight:'900',letterSpacing:1},filter:{color:'#838383',fontSize:9,fontWeight:'800',letterSpacing:.8},card:{backgroundColor:'#171717',borderWidth:1,borderColor:'#232323',borderRadius:9,padding:15,marginTop:9},cardTop:{flexDirection:'row',alignItems:'center',gap:7},marker:{width:6,height:6,borderRadius:4},mode:{fontSize:8,fontWeight:'900',letterSpacing:1.1},status:{marginLeft:'auto',color:'#838383',fontSize:8,fontWeight:'800',letterSpacing:.5},name:{color:'#ffffff',fontSize:17,fontWeight:'900',marginTop:12},map:{color:'#838383',fontSize:10,marginTop:3},bottom:{flexDirection:'row',alignItems:'center',gap:12,marginTop:17,flexWrap:'wrap'},metaItem:{flexDirection:'row',alignItems:'center',gap:6},meta:{color:'#b0b0b0',fontSize:9},button:{marginLeft:'auto',paddingVertical:9,paddingHorizontal:10,borderRadius:5,flexDirection:'row',alignItems:'center',gap:6},buttonText:{color:'#111111',fontSize:8,fontWeight:'900',letterSpacing:.6},note:{color:'#838383',fontSize:10,lineHeight:16,marginTop:17}});
