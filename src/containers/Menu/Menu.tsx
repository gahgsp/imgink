import { Box, Text, useInput } from "ink"
import { useState, type Dispatch, type SetStateAction } from "react"
import type { ActiveView } from "../../types"

const OPTIONS = [
    { id: "new-image", label: "[N]ew Image", view: "NEW" },
    { id: "clear-image", label: "[C]lear", view: "START" }
] as const

const COLOR_SCHEMA = {
    "new-image": {
        border: "cyan",
        background: "cyan"
    },
    "clear-image": {
        border: "red",
        background: "red"
    }
} as const

type MenuProps = {
    onSelectOption: Dispatch<SetStateAction<ActiveView>>
}

export function Menu({ onSelectOption }: MenuProps) {
    const [selectedOption, setSelectedOption] = useState<number>(0)

    useInput((_, key) => {
        if (key.downArrow) {
            setSelectedOption(previousOption => Math.min(OPTIONS.length - 1, previousOption + 1))
        }
        if (key.upArrow) {
            setSelectedOption(previousOption => Math.max(0, previousOption - 1))
        }

        if (key.return) {
            const choseOption = OPTIONS[selectedOption]?.view
            onSelectOption(choseOption as ActiveView)
        }
    })

    return (
        <Box flexDirection="column" alignItems="center">
            {OPTIONS.map((option, index) =>
                <Box
                    key={`${option.id}-container`}
                    borderStyle="single"
                    width="100%"
                    flexGrow={1}
                    borderColor={selectedOption === index ? COLOR_SCHEMA[option.id].border : "white"}
                    backgroundColor={selectedOption === index ? COLOR_SCHEMA[option.id].background : "inherit"}
                >
                    <Text key={`${option.view}-label`}>{option.label}</Text>
                </Box>
            )}
        </Box>
    )
}