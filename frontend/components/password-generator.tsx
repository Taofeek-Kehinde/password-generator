"use client"

import { motion } from "framer-motion"
import { Shield, Lock, Copy, RefreshCw, Check, AlertTriangle, Info } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

interface PasswordResponse {
  password: string
  strength: string
  strength_score: number
  feedback: string[]
}

interface PasswordOptions {
  length: number
  include_uppercase: boolean
  include_lowercase: boolean
  include_numbers: boolean
  include_special: boolean
  avoid_ambiguous: boolean
}

const defaultOptions: PasswordOptions = {
  length: 16,
  include_uppercase: true,
  include_lowercase: true,
  include_numbers: true,
  include_special: true,
  avoid_ambiguous: false,
}

export function PasswordGenerator() {
  const [password, setPassword] = useState<string>("")
  const [strength, setStrength] = useState<string>("")
  const [strengthScore, setStrengthScore] = useState<number>(0)
  const [feedback, setFeedback] = useState<string[]>([])
  const [options, setOptions] = useState<PasswordOptions>(defaultOptions)
  const [words, setWords] = useState<string>("")
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [copied, setCopied] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<string>("random")

  const generatePassword = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("http://127.0.0.1:8000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(options),
      })
      
      if (!response.ok) throw new Error("Failed to generate password")
      
      const data: PasswordResponse = await response.json()
      setPassword(data.password)
      setStrength(data.strength)
      setStrengthScore(data.strength_score)
      setFeedback(data.feedback)
    } catch {
      toast.error("Failed to generate password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const generateFromWords = async () => {
    if (!words.trim()) {
      toast.error("Please enter at least one word")
      return
    }
    
    setIsLoading(true)
    try {
      const wordList = words.split(/[\s,]+/).filter(w => w.trim())
      const response = await fetch("http://127.0.0.1:8000/generate-from-words", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          words: wordList,
          include_numbers: options.include_numbers,
          include_special: options.include_special,
          capitalize: true,
        }),
      })
      
      if (!response.ok) throw new Error("Failed to generate password")
      
      const data: PasswordResponse = await response.json()
      setPassword(data.password)
      setStrength(data.strength)
      setStrengthScore(data.strength_score)
      setFeedback(data.feedback)
    } catch {
      toast.error("Failed to generate password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = async () => {
    if (!password) return
    
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      toast.success("Password copied to clipboard!")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy password")
    }
  }

  const getStrengthColor = (str: string) => {
    switch (str.toLowerCase()) {
      case "strong": return "bg-[oklch(0.70_0.18_145)]"
      case "medium": return "bg-[oklch(0.75_0.18_85)]"
      case "weak": return "bg-[oklch(0.60_0.20_25)]"
      default: return "bg-[oklch(0.50_0.20_25)]"
    }
  }

  const getStrengthTextColor = (str: string) => {
    switch (str.toLowerCase()) {
      case "strong": return "text-[oklch(0.70_0.18_145)]"
      case "medium": return "text-[oklch(0.75_0.18_85)]"
      case "weak": return "text-[oklch(0.60_0.20_25)]"
      default: return "text-[oklch(0.50_0.20_25)]"
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="glass-card border-border/50 overflow-hidden">
        <CardHeader className="space-y-4 pb-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3"
          >
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Password Generator</CardTitle>
              <CardDescription>Create strong, unique passwords</CardDescription>
            </div>
          </motion.div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Password Display */}
          <motion.div 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative"
          >
            <div className="relative group">
              <div className={cn(
                "min-h-[80px] p-4 rounded-xl bg-secondary/50 border border-border/50 transition-all duration-300",
                password && "animate-pulse-glow"
              )}>
                {password ? (
                  <p className="password-display text-lg md:text-xl text-foreground break-all leading-relaxed">
                    {password}
                  </p>
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    Your secure password will appear here
                  </p>
                )}
              </div>
              
              {password && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-2 right-2 flex gap-2"
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyToClipboard}
                    className="h-8 w-8 bg-background/50 hover:bg-background"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[oklch(0.70_0.18_145)]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </motion.div>
              )}
            </div>
            
            {/* Strength Indicator */}
            {password && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Password Strength</span>
                  <span className={cn("text-sm font-semibold", getStrengthTextColor(strength))}>
                    {strength}
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${strengthScore}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={cn("h-full rounded-full", getStrengthColor(strength))}
                  />
                </div>
                
                {/* Feedback */}
                <div className="space-y-2">
                  {feedback.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      {item.includes("Excellent") ? (
                        <Check className="w-4 h-4 text-[oklch(0.70_0.18_145)]" />
                      ) : (
                        <Info className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className="text-muted-foreground">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Tabs for Generation Method */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="random">Random Password</TabsTrigger>
              <TabsTrigger value="words">Word-Based</TabsTrigger>
            </TabsList>
            
            <TabsContent value="random" className="space-y-6 mt-6">
              {/* Length Slider */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base">Password Length</Label>
                  <span className="text-2xl font-bold text-primary">{options.length}</span>
                </div>
                <Slider
                  value={[options.length]}
                  onValueChange={(value) => setOptions({ ...options, length: value[0] })}
                  min={8}
                  max={64}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>8</span>
                  <span>64</span>
                </div>
              </div>

              {/* Character Options */}
              <div className="space-y-4">
                <Label className="text-base">Character Types</Label>
                <div className="grid gap-4">
                  <OptionSwitch
                    id="uppercase"
                    label="Uppercase Letters"
                    description="A-Z"
                    checked={options.include_uppercase}
                    onCheckedChange={(checked) => setOptions({ ...options, include_uppercase: checked })}
                  />
                  <OptionSwitch
                    id="lowercase"
                    label="Lowercase Letters"
                    description="a-z"
                    checked={options.include_lowercase}
                    onCheckedChange={(checked) => setOptions({ ...options, include_lowercase: checked })}
                  />
                  <OptionSwitch
                    id="numbers"
                    label="Numbers"
                    description="0-9"
                    checked={options.include_numbers}
                    onCheckedChange={(checked) => setOptions({ ...options, include_numbers: checked })}
                  />
                  <OptionSwitch
                    id="special"
                    label="Special Characters"
                    description="!@#$%^&*"
                    checked={options.include_special}
                    onCheckedChange={(checked) => setOptions({ ...options, include_special: checked })}
                  />
                  <OptionSwitch
                    id="ambiguous"
                    label="Avoid Ambiguous Characters"
                    description="Exclude 1, l, I, 0, O"
                    checked={options.avoid_ambiguous}
                    onCheckedChange={(checked) => setOptions({ ...options, avoid_ambiguous: checked })}
                  />
                </div>
              </div>

              {/* Generate Button */}
              <Button 
                onClick={generatePassword} 
                disabled={isLoading}
                className="w-full h-12 text-base"
              >
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Generate Secure Password
                  </>
                )}
              </Button>
            </TabsContent>
            
            <TabsContent value="words" className="space-y-6 mt-6">
              {/* Word Input */}
              <div className="space-y-4">
                <Label className="text-base">Enter Memorable Words</Label>
                <Input
                  placeholder="Enter words separated by spaces or commas (e.g., coffee sunset mountain)"
                  value={words}
                  onChange={(e) => setWords(e.target.value)}
                  className="h-12"
                />
                <p className="text-sm text-muted-foreground flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Use words that are meaningful to you but not easily guessable by others.
                </p>
              </div>

              {/* Word-based Options */}
              <div className="space-y-4">
                <Label className="text-base">Additional Security</Label>
                <div className="grid gap-4">
                  <OptionSwitch
                    id="word-numbers"
                    label="Add Numbers"
                    description="Insert random numbers"
                    checked={options.include_numbers}
                    onCheckedChange={(checked) => setOptions({ ...options, include_numbers: checked })}
                  />
                  <OptionSwitch
                    id="word-special"
                    label="Add Special Characters"
                    description="Insert special separators"
                    checked={options.include_special}
                    onCheckedChange={(checked) => setOptions({ ...options, include_special: checked })}
                  />
                </div>
              </div>

              {/* Generate Button */}
              <Button 
                onClick={generateFromWords} 
                disabled={isLoading}
                className="w-full h-12 text-base"
              >
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Generate from Words
                  </>
                )}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

interface OptionSwitchProps {
  id: string
  label: string
  description: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

function OptionSwitch({ id, label, description, checked, onCheckedChange }: OptionSwitchProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/30 transition-colors hover:bg-secondary/50"
    >
      <div className="space-y-0.5">
        <Label htmlFor={id} className="text-sm font-medium cursor-pointer">
          {label}
        </Label>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
    </motion.div>
  )
}
