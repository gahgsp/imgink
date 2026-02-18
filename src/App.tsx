import { useState } from "react"
import type { ActiveView } from "./types"
import { Box } from "ink"
import { Menu } from "./containers/Menu/Menu"
import { Content } from "./containers/Content/Content"

export function App() {
    const [currentView, setCurrentView] = useState<ActiveView>("START")
    const [currentImagePath, setCurrentImagePath] = useState<string>("")

    return (
        <Box height="100%">
            <Box width={20} borderStyle="bold" flexDirection="column">
                <Menu onSelectOption={setCurrentView} />
            </Box>
            <Box flexGrow={1} borderStyle="bold" flexDirection="column">
                <Content currentView={currentView} currentImagePath={currentImagePath} setCurrentImagePath={setCurrentImagePath} setCurrentView={setCurrentView} />
            </Box>
        </Box>
    )
}
