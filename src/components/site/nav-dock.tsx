import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { BriefcaseIcon, HomeIcon, Layers3Icon, MailIcon, RouteIcon, TrophyIcon } from "lucide-react"
import { SiGithub } from "react-icons/si"
import Dock, { type DockItemData } from "@/components/reactbits/Dock"
import { profile } from "@/data/site"

const sections = [
  { id: "top", label: "Home", icon: HomeIcon },
  { id: "work", label: "Work", icon: BriefcaseIcon },
  { id: "hackathons", label: "Hackathons", icon: TrophyIcon },
  { id: "journey", label: "Journey", icon: RouteIcon },
  { id: "stack", label: "Stack", icon: Layers3Icon },
  { id: "contact", label: "Contact", icon: MailIcon },
]

// Neutral, warm-black glass to match the site instead of the default tint.
const tokens = {
  "--dock-panel": "rgba(22, 21, 20, 0.72)",
  "--dock-tile": "linear-gradient(180deg, #262523 0%, #1b1a19 100%)",
  "--dock-label": "#1f1e1c",
  "--dock-dot": "oklch(0.83 0.125 78)",
} as React.CSSProperties

function useActiveSection() {
  const [active, setActive] = useState("top")
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

export function NavDock() {
  const active = useActiveSection()

  const items: DockItemData[] = [
    ...sections.map(({ id, label, icon: Icon }) => ({
      label,
      icon: <Icon strokeWidth={1.75} />,
      active: active === id,
      onClick: () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
    })),
    { separator: true },
    { label: "GitHub", icon: <SiGithub />, onClick: () => window.open(profile.github, "_blank", "noopener") },
  ]

  return (
    <motion.nav
      aria-label="Sections"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 [&>*]:pointer-events-auto"
    >
      <Dock items={items} theme="dark" baseItemSize={42} magnification={62} distance={150} showIndicators style={tokens} />
    </motion.nav>
  )
}
