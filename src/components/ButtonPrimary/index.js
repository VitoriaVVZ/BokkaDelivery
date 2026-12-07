import { TouchableOpacity, Text } from 'react-native';
import { styles } from './style';

export function ButtonPrimary({ title, onPress, disabled = false, style }) {
    return (
        <TouchableOpacity
            style={[styles.button, disabled && styles.buttonDisabled, style]}
            activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}
