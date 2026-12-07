import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';

export const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 52,
        backgroundColor: colors.colorEmerald,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: colors.colorWhite,
        fontSize: 16,
        fontWeight: '700',
    },
});
