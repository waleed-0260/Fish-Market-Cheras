"use client"

import { motion } from "framer-motion"
import { Fish, ChefHat, UtensilsCrossed } from "lucide-react"
import { experienceSteps } from "@/lib/data/info"

const icons = [Fish, ChefHat, UtensilsCrossed]

export function ExperienceSteps() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
      {experienceSteps.map((step, i) => {
        const Icon = icons[i]
        return (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <div className="flex size-14 items-center justify-center rounded-full bg-teal/10 text-teal">
              <Icon className="size-6" />
            </div>
            <span className="font-heading text-lg font-semibold text-charcoal">
              {i + 1}. {step.title}
            </span>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
