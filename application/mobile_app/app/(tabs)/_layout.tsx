import FontAwesome from '@expo/vector-icons/FontAwesome'
import { Tabs } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: '#FFB267',
				tabBarInactiveTintColor: '#B0B0B0',
				tabBarShowLabel: false,
				tabBarStyle: styles.tabBar,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					tabBarIcon: ({ color }) => <FontAwesome name="home" size={28} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="dashboard"
				options={{
					tabBarIcon: ({ color }) => <FontAwesome name="cog" size={28} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="user"
				options={{
					tabBarIcon: ({ color }) => <FontAwesome name="user" size={28} color={color} />,
				}}
			/>
		</Tabs>
	)
}

const styles = StyleSheet.create({
	tabBar: {
		backgroundColor: '#211D1D',
		borderTopWidth: 0,
		height: 70,
	},
})
