import { Box, Spacer, Text } from "ink"
import TextInput from "ink-text-input"
import { useState, type Dispatch, type SetStateAction } from "react"
import type { ActiveView } from "../../types"
import { Button } from "../../components/Button/Button"

type NewProps = {
    setImagePath: Dispatch<SetStateAction<string>>
    setCurrentView: Dispatch<SetStateAction<ActiveView>>
}

export function New({ setCurrentView, setImagePath }: NewProps) {
    const [path, setPath] = useState<string>("")

    const handleOnGenerateImage = () => {
        setImagePath(path)
        setCurrentView("DISPLAY")
    }

    return (
        <Box alignItems="center">
            <Text>Image Path:</Text>
            <Box borderStyle="classic" width="80%">
                <TextInput value={path} onChange={setPath} showCursor={true} />
            </Box>
            <Spacer />
            <Button label="Generate" onClick={handleOnGenerateImage} />
        </Box>
    )
}