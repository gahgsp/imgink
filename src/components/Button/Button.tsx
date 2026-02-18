import { Box, Text, useFocus, useInput } from "ink"

type ButtonProps = {
    label: string
    // It is not actually a click action, but let's keep it as this component should mimic an actual button.
    onClick: () => void
}

export function Button({ label, onClick }: ButtonProps) {
    const { isFocused } = useFocus()

    useInput((_, key) => {
        if (isFocused && key.return) {
            onClick()
        }
    })

    return (
        <Box
            borderStyle="round"
            borderColor={isFocused ? "cyan" : "gray"}
            backgroundColor={isFocused ? "cyan" : "inherit"}
        >
            <Text color={isFocused ? "white" : "inherit"}>{label}</Text>
        </Box>
    )
}
