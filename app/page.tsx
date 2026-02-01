"use client"

import { useState } from "react"
import { Heart, MessageCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

const adviceResponses: Record<string, string[]> = {
  "付き合う前": [
    "相手もあなたに興味を持っている可能性が高いです。もう少し積極的にアプローチしてみましょう。",
    "焦らず、自然体で接することが大切です。まずは共通の話題を見つけてみて。",
    "相手のペースを尊重しながら、少しずつ距離を縮めていくのがおすすめです。",
  ],
  "既読スルー": [
    "相手も忙しい時があります。少し時間を置いて、軽い話題で再度連絡してみましょう。",
    "既読スルーは必ずしもネガティブな意味ではありません。相手の状況を考えてあげて。",
    "返信を催促するのは避けて、自分の時間を大切にしながら待ってみましょう。",
  ],
  "告白前": [
    "直接会って伝えるのが一番誠意が伝わります。勇気を出して、素直な気持ちを伝えてみて。",
    "タイミングを見計らうことも大切ですが、考えすぎないで。あなたの気持ちは本物です。",
    "告白は相手への最大の敬意。結果はどうあれ、伝えることに価値があります。",
  ],
  "交際中": [
    "コミュニケーションは関係の基盤です。気になることがあれば、優しく話し合いましょう。",
    "お互いの時間を尊重しながら、一緒にいる時間を大切にしてください。",
    "小さな「ありがとう」や「好き」を伝え続けることが、長続きの秘訣です。",
  ],
  "default": [
    "メッセージから、相手はあなたに好意的な印象を持っているように感じます。",
    "相手の言葉の裏にある気持ちを考えてみましょう。きっと良い方向に進みますよ。",
    "焦らず、自分らしくいることが一番大切です。応援しています！",
  ],
}

export default function HomePage() {
  const [message, setMessage] = useState("")
  const [situation, setSituation] = useState("")
  const [advice, setAdvice] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = () => {
    if (!message.trim()) return

    setIsLoading(true)
    setAdvice("")

    // Simulate AI response delay
    setTimeout(() => {
      const category = situation || "default"
      const responses = adviceResponses[category] || adviceResponses["default"]
      const randomAdvice = responses[Math.floor(Math.random() * responses.length)]
      setAdvice(randomAdvice)
      setIsLoading(false)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-lg px-4 py-8 md:py-12">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Heart className="h-8 w-8 text-primary" fill="currentColor" />
            <Sparkles className="h-5 w-5 text-primary/70" />
          </div>
          <h1 className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            恋愛LINE相談AI
          </h1>
          <p className="text-balance text-muted-foreground">
            あなたの恋の悩み、一緒に考えます。
            <br />
            <span className="text-sm">気軽に相談してくださいね。</span>
          </p>
        </header>

        {/* Main Form Card */}
        <Card className="border-border/50 shadow-lg">
          <CardContent className="p-5 md:p-6">
            {/* Textarea */}
            <div className="mb-5">
              <label
                htmlFor="line-message"
                className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                LINEのメッセージを貼り付けてください
              </label>
              <Textarea
                id="line-message"
                placeholder="例）「今度の週末、予定ある？」って聞かれたんだけど、これってどういう意味かな..."
                className="min-h-[140px] resize-none border-input bg-card text-foreground placeholder:text-muted-foreground focus:border-primary"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {/* Situation Select */}
            <div className="mb-6">
              <label
                htmlFor="situation"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                状況を選んでください（任意）
              </label>
              <Select value={situation} onValueChange={setSituation}>
                <SelectTrigger
                  id="situation"
                  className="w-full border-input bg-card text-foreground"
                >
                  <SelectValue placeholder="選択してください" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="付き合う前">付き合う前</SelectItem>
                  <SelectItem value="既読スルー">既読スルー</SelectItem>
                  <SelectItem value="告白前">告白前</SelectItem>
                  <SelectItem value="交際中">交際中</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={!message.trim() || isLoading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              size="lg"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  分析中...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  AIに相談する
                </span>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Result Area */}
        {advice && (
          <Card className="mt-6 border-primary/30 bg-card shadow-md animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CardContent className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-foreground">AIからのアドバイス</h2>
              </div>
              <p className="leading-relaxed text-foreground">{advice}</p>
            </CardContent>
          </Card>
        )}

        {/* Note */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          ※無料版は短文アドバイスのみ
        </p>

        {/* Footer */}
        <footer className="mt-10 text-center text-xs text-muted-foreground/70">
          <p>あなたの恋を全力で応援しています</p>
        </footer>
      </div>
    </main>
  )
}
