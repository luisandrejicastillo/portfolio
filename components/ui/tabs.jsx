"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "../../lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-auto rounded-md p-1 text-primary",
      className
    )}
    {...props} />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
        "inline-flex items-center w-full bg-[linear-gradient(135deg,rgba(41,154,212,0.22),rgba(240,180,92,0.10))] border border-[#299AD4]/15 justify-center " +
        "whitespace-nowrap text-white rounded-lg p-3 text-base font-medium ring-offset-white" +
        "transition-all disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-[#F0B45C]/50 data-[state=active]:bg-[linear-gradient(135deg,#299AD4,#F0B45C)] " +
        "data-[state=active]:text-primary data-[state=active]:font-bold data-[state=active]:shadow-[0_12px_30px_rgba(45,174,204,0.16)]", 
        className
    )}
    {...props} />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "min-h-[480px] ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:ring-offset-slate-950 dark:focus-visible:ring-slate-300",
      className
    )}
    {...props} />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
