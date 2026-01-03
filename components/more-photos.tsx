"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

interface PictureData {
  src: string
  note: string
}

const pictures: PictureData[] = [
  { src: "/polaroid-img/polaroid-1.jpg", note: "" },
  { src: "/polaroid-img/polaroid-2.jpg", note: "" },
  { src: "/polaroid-img/polaroid-3.jpg", note: "" },
  { src: "/polaroid-img/polaroid-4.jpg", note: "" },
  { src: "/polaroid-img/polaroid-5.jpg", note: "" },
  { src: "/polaroid-img/polaroid-6.jpg", note: "" },
  { src: "/polaroid-img/polaroid-7.jpg", note: "" },
  { src: "/polaroid-img/polaroid-8.jpg", note: "" },
  { src: "/polaroid-img/polaroid-9.jpg", note: "" },
  { src: "/polaroid-img/polaroid-10.jpg", note: "" },
]

interface Position {
  x: number
  y: number
  rotate: number
}

export default function MorePhotos() {
  const [positions, setPositions] = useState<Position[]>([])
  const [dragging, setDragging] = useState<number | null>(null)
  const [dragStartPos, setDragStartPos] = useState<{ x: number; y: number } | null>(null)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const previousTouch = useRef<{ clientX: number; clientY: number } | null>(null)

  useEffect(() => {
    const range = 100
    const initialPositions = pictures.map(() => ({
      x: Math.random() * (range * 2) - range,
      y: Math.random() * (range * 2) - range,
      rotate: Math.random() * (range / 2) - range / 4,
    }))
    setPositions(initialPositions)
  }, [])

  const handleMouseDown = (index: number, e: React.MouseEvent) => {
    setDragging(index)
    setDragStartPos({ x: e.clientX, y: e.clientY })
  }

  const handleTouchStart = (index: number, e: React.TouchEvent) => {
    setDragging(index)
    setDragStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY })
    previousTouch.current = {
      clientX: e.touches[0].clientX,
      clientY: e.touches[0].clientY,
    }
  }

  const handleMove = (e: MouseEvent | TouchEvent) => {
    if (dragging === null) return

    let movementX = 0
    let movementY = 0

    if (e.type === "touchmove") {
      const touch = (e as TouchEvent).touches[0]
      if (previousTouch.current) {
        movementX = touch.clientX - previousTouch.current.clientX
        movementY = touch.clientY - previousTouch.current.clientY
      }
      previousTouch.current = { clientX: touch.clientX, clientY: touch.clientY }
    } else {
      movementX = (e as MouseEvent).movementX
      movementY = (e as MouseEvent).movementY
    }

    setPositions((prev) => {
      const newPositions = [...prev]
      newPositions[dragging] = {
        ...newPositions[dragging],
        x: newPositions[dragging].x + movementX,
        y: newPositions[dragging].y + movementY,
      }
      return newPositions
    })
  }

  const handleEnd = (e: MouseEvent | TouchEvent) => {
    if (dragging === null || !dragStartPos) return

    let endX = 0
    let endY = 0

    if (e.type === "touchend") {
      const touch = (e as TouchEvent).changedTouches[0]
      endX = touch.clientX
      endY = touch.clientY
    } else {
      endX = (e as MouseEvent).clientX
      endY = (e as MouseEvent).clientY
    }

    const distance = Math.sqrt(Math.pow(endX - dragStartPos.x, 2) + Math.pow(endY - dragStartPos.y, 2))

    // If moved less than 5px, consider it a click
    if (distance < 5) {
      setSelectedImage(dragging)
    }

    setDragging(null)
    setDragStartPos(null)
    previousTouch.current = null
  }

  useEffect(() => {
    if (dragging !== null) {
      document.addEventListener("mousemove", handleMove)
      document.addEventListener("touchmove", handleMove)
      document.addEventListener("mouseup", handleEnd)
      document.addEventListener("touchend", handleEnd)

      return () => {
        document.removeEventListener("mousemove", handleMove)
        document.removeEventListener("touchmove", handleMove)
        document.removeEventListener("mouseup", handleEnd)
        document.removeEventListener("touchend", handleEnd)
      }
    }
  }, [dragging, dragStartPos])

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const goToPrevious = () => {
    if (selectedImage === null) return
    const newIndex = selectedImage === 0 ? pictures.length - 1 : selectedImage - 1
    setSelectedImage(newIndex)
  }

  const goToNext = () => {
    if (selectedImage === null) return
    const newIndex = selectedImage === pictures.length - 1 ? 0 : selectedImage + 1
    setSelectedImage(newIndex)
  }

  return (
    <>
      <section
        id="more-photos"
        className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center py-20 font-[var(--font-caveat)]"
      >
        <p className="text-muted-foreground font-light tracking-wide">
          A further glimpse into moments that caught my eye. Unposed, unfiltered, and true to the moment.
        </p>

        <div className="relative w-full h-[800px]">
          <div className="absolute top-1/2 left-1/2">
            {pictures.map((picture, index) => (
              <div
                key={index}
                className="absolute cursor-pointer select-none"
                style={{
                  top: positions[index] ? `${positions[index].y}px` : "0px",
                  left: positions[index] ? `${positions[index].x}px` : "0px",
                  transform: positions[index]
                    ? `translate(-50%, -50%) rotate(${positions[index].rotate}deg)`
                    : "translate(-50%, -50%)",
                  width: "314px",
                  height: "314px",
                  padding: "7px",
                  borderRadius: "3px",
                  background: "#fff",
                  boxShadow: "0 0 20px rgba(0, 0, 0, 0.3)",
                }}
                onMouseDown={(e) => handleMouseDown(index, e)}
                onTouchStart={(e) => handleTouchStart(index, e)}
              >
                <img
                  src={picture.src}
                  alt=""
                  className="pointer-events-none"
                  style={{
                    width: "300px",
                    height: "300px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-4 right-4 p-2 text-primary hover:bg-secondary/20 rounded transition-colors duration-300"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Image Content */}
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-video bg-black/80 rounded-sm overflow-hidden flex items-center justify-center">
                <img
                  src={pictures[selectedImage].src}
                  alt=""
                  className="max-w-full max-h-full object-contain"
                  style={{ filter: "none" }}
                />
              </div>
            </motion.div>

            {/* Navigation Arrows */}
            <motion.button
              className="absolute left-4 p-2 text-primary hover:bg-secondary/20 rounded transition-colors duration-300"
              onClick={(e) => {
                e.stopPropagation()
                goToPrevious()
              }}
              aria-label="Previous image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ChevronLeft className="w-8 h-8" />
            </motion.button>

            <motion.button
              className="absolute right-4 p-2 text-primary hover:bg-secondary/20 rounded transition-colors duration-300"
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
              aria-label="Next image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ChevronRight className="w-8 h-8" />
            </motion.button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-sm font-light text-muted-foreground">
              {selectedImage + 1} / {pictures.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
