import { Box, Text } from "ink"
import Spinner from "ink-spinner"
import { useGenerateImage } from "../../hooks/useGenerateImage"

type DrawProps = {
    imagePath: string
}

export function Draw({ imagePath }: DrawProps) {
    const { image } = useGenerateImage(imagePath)

    if (image) {
        return (
            <Box flexDirection="column">
                {image.map((row, y) => (
                    <Text key={y}>
                        {row.map((pixel, x) => (
                            <Text key={x} color={pixel.color}>
                                {pixel.char}
                            </Text>
                        ))}
                    </Text>
                ))}
            </Box>
        )
    }

    return (
        <Box width="100%" height="100%" justifyContent="center" alignItems="center">
            <Spinner type="dots12" />
            <Text>&nbsp;Generating Image...</Text>
        </Box>
    )

}
