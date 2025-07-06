const colors = [
  "#F59E0B", "#10B981", "#3B82F6", "#6366F1", "#8B5CF6", "#EC4899", "#EF4444"
]

function getAvatarColor(name: string) {
  const hash = [...name].reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

export default function GeneratedAvatar({ name, size=40 }: { name: string, size?: number }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  const bgColor = getAvatarColor(name)

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: "#fff",
        width: size,
        height: size,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.5rem",
        fontWeight: "bold",
      }}
    >
      {initials}
    </div>
  )
}
