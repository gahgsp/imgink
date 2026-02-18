import { intToRGBA, Jimp } from "jimp"
import { useState, useEffect } from "react"

// Using the "The Extended Detail Set" as it contains the best selection of characters for high-detailed images.
// Source: https://inkmeascii.com/blog/best-ascii-characters/
const ASCII_CHARS = "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/|()1{}[]?-_+~<>i!lI;:,\"^`'. "

export interface AsciiPixel {
    char: string
    color: string
}

export function useGenerateImage(path: string | null) {
    const [image, setImage] = useState<AsciiPixel[][] | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        if (!path) return

        const loadImage = async () => {
            setIsLoading(true)
            setError(null)

            try {
                const loadedImage = await Jimp.read(path)
                loadedImage.resize({ w: 120, h: 60 })
                loadedImage.contrast(0.3)

                const rows: AsciiPixel[][] = []

                for (let y = 0; y < loadedImage.bitmap.height; y++) {
                    const row: AsciiPixel[] = []

                    for (let x = 0; x < loadedImage.bitmap.width; x++) {
                        const { r, g, b } = intToRGBA(loadedImage.getPixelColor(x, y))

                        // I wanted to make it easier to visualize two distinct colors from each other, so I found out about "perceived brightness".
                        // It is an already well-known technique for improving accessibility in the context of computer science. Briefly:
                        // "Two colors provide good color visibility if the brightness difference and the color difference between the two colors are greater than a set range."
                        // The formula is the following: sqrt(0.299*R² + 0.587*G² + 0.114*B²)
                        const perceivedBrightness = Math.sqrt(0.299 * r * r + 0.587 * g * g + 0.114 * b * b)

                        // This formula retrieves the first characters in the ASCII preset the more the colors are darker.
                        // Considering the preset, from left to right it goes from darkest areas to lightest areas.
                        const charIndex = Math.floor((perceivedBrightness / 255) * (ASCII_CHARS.length - 1))

                        // In the first iterations I thought the colors were not strong enough, almost as I was using a pastel color palette.
                        // Added this constant to make the colors darker and easier to be seen.
                        const darkFactor = 0.7
                        const darkR = Math.floor(r * darkFactor)
                        const darkG = Math.floor(g * darkFactor)
                        const darkB = Math.floor(b * darkFactor)

                        const hex = "#" + ((darkR << 16) + (darkG << 8) + darkB).toString(16).padStart(6, '0')

                        row.push({
                            char: ASCII_CHARS[charIndex]!,
                            color: hex
                        })
                    }

                    rows.push(row)
                }

                setImage(rows)

            } catch (err) {
                setError(err instanceof Error ? err : new Error('An error happened while loading the image. Please, try again.'))
            } finally {
                setIsLoading(true)
            }
        }

        loadImage()
    }, [path])

    return { image, isLoading, error }
}