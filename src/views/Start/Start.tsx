import { Box } from "ink"
import BigText from "ink-big-text"
import Gradient from "ink-gradient"

export function Start() {
    return (
        <Box flexDirection="column" justifyContent="center">
            <Gradient name="cristal">
                <BigText text="IMGINK" align="center" />
            </Gradient>
            <BigText text="Generate images using ASCII." font="tiny" align="center" maxLength={50} />
        </Box>
    )
}