import { useMqtt } from '@/hooks/useMqtt'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface UiCardProps {
	title: string
	iconName: string
	topic: string
	enabled: boolean        
	format?: 'int' | 'float'
}

export const UiCard: React.FC<UiCardProps> = ({
	title,
	iconName,
	topic,
	enabled,
	format = 'int',
}) => {
	const rawValue = useMqtt(topic, '0')
	const [lastValidValue, setLastValidValue] = useState('0')

	useEffect(() => {
		const n = Number.parseFloat(rawValue)
		if (Number.isFinite(n)) {
			setLastValidValue(rawValue)
		}
	}, [rawValue])

	const displayedValue = (() => {
		if (!enabled) {
			return format === 'float' ? '0.0' : '0'
		}

		const n = Number.parseFloat(lastValidValue)
		if (!Number.isFinite(n)) {
			return format === 'float' ? '0.0' : '0'
		}

		return format === 'int'
			? Math.round(n).toString()
			: n.toFixed(1)
	})()

	return (
		<View style={styles.card}>
			<View style={styles.infoBlock}>
				<View style={styles.topRow}>
					<Text style={styles.value}>{displayedValue}</Text>
					<MaterialCommunityIcons
						name={iconName as any}
						size={32}
						color="#FFFFFF"
					/>
				</View>

				<Text style={styles.label}>{title}</Text>
				<View style={styles.separator} />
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
})
