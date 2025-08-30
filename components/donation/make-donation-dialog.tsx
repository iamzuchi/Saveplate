"use client"

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import axios from "axios"
import { useSession } from "next-auth/react"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/utils/spinner"

export function MakeDonationDialog({ disabled }: { disabled?: boolean }) {
  const { data: session } = useSession()
  

  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [itemSize, setItemSize] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [pickupLat, setPickupLat] = useState<number | null>(null)
  const [pickupLng, setPickupLng] = useState<number | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [description, setDescription] = useState("")

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPickupLat(pos.coords.latitude)
        setPickupLng(pos.coords.longitude)
      },
      () => {
        toast.error("Location permission required.")
      }
    )
  }, [])

  const handleImageUpload = async (file: File) => {
    const formData = new FormData()
    formData.append("file", file)

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    })

    const data = await res.json()
    return data.secure_url

  }

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (session?.user.role !== "DONOR") {
      toast.error("Only donors can create donations.")
      return
    }
    if (!pickupLat || !pickupLng) {
      toast.error("Please enable location access.")
      return
    }

    if (!imageFile) {
      toast.error("Select an image.")
      return
    } 

    setLoading(true)

    try {
      const imageUrl = await handleImageUpload(imageFile)

      await axios.post("/api/donations", {
        title,
        category,
        description,
        itemSize,
        expiryDate,
        pickupLat,
        pickupLng,
        image: imageUrl
      })

      toast.success("Donation created!")
      setOpen(false)
    } catch (err) {
      console.error("Error creating donation:", err)
      toast.error("Failed to create donation.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default" disabled={disabled}>+ Make Donation</Button>
      </DialogTrigger>

      <DialogContent className="max-w-lg p-6 space-y-4">
        <DialogTitle className="text-xl font-bold">New Donation</DialogTitle>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Item Name</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>

          <div>
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Fruits">Fruits</SelectItem>
                <SelectItem value="Vegetables">Vegetables</SelectItem>
                <SelectItem value="Baked Goods">Baked Goods</SelectItem>
                <SelectItem value="Drinks & Snacks">Drinks & Snacks</SelectItem>
                <SelectItem value="Prepared Meals">Prepared Meals</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Item Size</Label>
            <Select value={itemSize} onValueChange={setItemSize}>
              <SelectTrigger>
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Small">Small</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Large">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Expiry Date & Time</Label>
            <Input type="datetime-local" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} required />
          </div>

          <div>
            <Label>Upload Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => e.target.files && setImageFile(e.target.files[0])} required />
          </div>

          <div className="text-gray-600 text-sm">
            📍 Location: {pickupLat && pickupLng ? `${pickupLat}, ${pickupLng}` : "Detecting..."}
          </div>

          <div className="text-gray-600 text-sm">
            🏠 Address: {session?.user.restaurantAddress || "Not set"}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? <Spinner /> : "Create Donation"} 
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
