import { Draw } from "../../views/ImageDisplay/ImageDisplay"
import { New } from "../../views/New/New"
import { Start } from "../../views/Start/Start"
import type { ActiveView } from "../../types"
import type { Dispatch, SetStateAction } from "react"

type ContentProps = {
    currentView: ActiveView
    setCurrentView: Dispatch<SetStateAction<ActiveView>>
    currentImagePath: string
    setCurrentImagePath: Dispatch<SetStateAction<string>>
}

export function Content({ currentView, setCurrentImagePath, setCurrentView, currentImagePath }: ContentProps) {
    switch (currentView) {
        case 'START':
            return <Start />
        case 'NEW':
            return <New setCurrentView={setCurrentView} setImagePath={setCurrentImagePath} />
        case 'DISPLAY':
            return <Draw imagePath={currentImagePath} />
    }
}