'use client'

import { useState } from 'react'
import { Bot, AlertTriangle, CheckCircle, ThumbsUp, ThumbsDown, Copy, RefreshCw } from 'lucide-react'
import { cn } from '../../lib/design-system'

interface AIResponseProps {
  type: 'feedback' | 'infringement'
  title: string
  content: string
  confidence?: number
  timestamp: Date
  onRegenerate?: () => void
  onCopy?: () => void
  onFeedback?: (isPositive: boolean) => void
  className?: string
}

export function AIResponse({
  type,
  title,
  content,
  confidence,
  timestamp,
  onRegenerate,
  onCopy,
  onFeedback,
  className
}: AIResponseProps) {
  const [userFeedback, setUserFeedback] = useState<'positive' | 'negative' | null>(null)

  const handleFeedback = (isPositive: boolean) => {
    setUserFeedback(isPositive ? 'positive' : 'negative')
    onFeedback?.(isPositive)
  }

  const getTypeStyles = () => {
    switch (type) {
      case 'feedback':
        return {
          icon: <Bot className="w-5 h-5 text-blue-500" />,
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          textColor: 'text-blue-900'
        }
      case 'infringement':
        return {
          icon: <AlertTriangle className="w-5 h-5 text-red-500" />,
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          textColor: 'text-red-900'
        }
      default:
        return {
          icon: <Bot className="w-5 h-5 text-gray-500" />,
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          textColor: 'text-gray-900'
        }
    }
  }

  const styles = getTypeStyles()

  return (
    <div className={cn('rounded-lg border p-4', styles.bgColor, styles.borderColor, className)}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-1">
          {styles.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className={cn('font-semibold text-sm', styles.textColor)}>
              {title}
            </h3>

            <div className="flex items-center gap-2">
              {confidence && (
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-gray-500">
                    {Math.round(confidence * 100)}% confidence
                  </span>
                </div>
              )}

              <span className="text-xs text-gray-400">
                {timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>

          <div className="mt-2">
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{content}</p>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleFeedback(true)}
                className={cn(
                  'p-1 rounded transition-colors',
                  userFeedback === 'positive'
                    ? 'text-green-600 bg-green-100'
                    : 'text-gray-400 hover:text-green-600 hover:bg-green-50'
                )}
              >
                <ThumbsUp className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleFeedback(false)}
                className={cn(
                  'p-1 rounded transition-colors',
                  userFeedback === 'negative'
                    ? 'text-red-600 bg-red-100'
                    : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                )}
              >
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {onCopy && (
                <button
                  onClick={onCopy}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  title="Copy response"
                >
                  <Copy className="w-4 h-4" />
                </button>
              )}

              {onRegenerate && (
                <button
                  onClick={onRegenerate}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  title="Regenerate response"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

