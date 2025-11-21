import { MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import { StyleSheet, Switch, Text, View } from 'react-native'
import { useMqtt } from '@/hooks/useMqtt'

interface UiCardProps {
	title: string
	iconName: string
	topic: string
	controlTopic: string
	format?: 'int' | 'float'
	publishMqtt: (topic: string, value: string) => void
}

export const UiCard: React.FC<UiCardProps> = ({
	title,
	iconName,
	topic,
	controlTopic,
	format = 'int',
	publishMqtt,
}) => {
	const rawValue = useMqtt(topic)
	const controlValue = useMqtt(controlTopic, 'OFF')

	const [isEnabled, setIsEnabled] = useState(controlValue === 'ON')

	useEffect(() => {
		setIsEnabled(controlValue === 'ON')
	}, [controlValue])

	const toggleSwitch = () => {
		const newValue = !isEnabled
		setIsEnabled(newValue)
		publishMqtt(controlTopic, newValue ? 'ON' : 'OFF')
	}

	const value = format === 'int'
		? Math.round(Number.parseFloat(rawValue)).toString()
		: Number.parseFloat(rawValue).toFixed(1)

	return (
		<View style={styles.card}>
			<View style={styles.infoBlock}>
				<View style={styles.topRow}>
					<Text style={styles.value}>{value}</Text>
					<MaterialCommunityIcons name={iconName as any} size={32} color="#FFFFFF" />
				</View>
				<Text style={styles.label}>{title}</Text>
				<View style={styles.separator} />
			</View>

			<View style={styles.bottomBlock}>
				<Switch
					trackColor={{ false: '#4A4747', true: '#FFB267' }}
					thumbColor={isEnabled ? '#1F1C1C' : '#EAEAEA'}
					onValueChange={toggleSwitch}
					value={isEnabled}
					style={styles.switch}
				/>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	card: {
		width: '47%',
		aspectRatio: 1.05,
		backgroundColor: '#282424',
		borderRadius: 18,
		paddingHorizontal: 16,
		paddingVertical: 12,
		marginBottom: 14,
		justifyContent: 'space-between',
	},
	infoBlock: {
		flex: 7,
		justifyContent: 'flex-start',
	},
	topRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 8,
	},
	value: {
		fontSize: 38,
		color: '#FFFFFF',
		fontWeight: '700',
	},
	label: {
		color: '#D6D6D6',
		fontSize: 15,
		marginBottom: 12,
	},
	separator: {
		width: '100%',
		height: 1,
		backgroundColor: 'rgba(255,255,255,0.12)',
		marginBottom: 12,
	},
	bottomBlock: {
		flex: 3,
		justifyContent: 'center',
	},
	switch: {
		alignSelf: 'flex-end',
	},
})
