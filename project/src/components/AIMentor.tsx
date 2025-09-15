import React, { useState } from 'react'
import { MessageCircle, Send, Bot, User, Lightbulb, ExternalLink } from 'lucide-react'
import { AIMentorService, MentorResponse } from '../services/aiMentorService'

interface Message {
  id: string
  type: 'user' | 'mentor'
  content: string
  timestamp: Date
  response?: MentorResponse
}

const AIMentor = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'mentor',
      content: "Bonjour ! Je suis votre mentor IA. Je peux vous aider avec vos questions sur la programmation, les hackathons, l'apprentissage de nouvelles technologies, et bien plus encore. Comment puis-je vous aider aujourd'hui ?",
      timestamp: new Date(),
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await AIMentorService.askMentor(inputMessage)
      
      const mentorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'mentor',
        content: response.message,
        timestamp: new Date(),
        response
      }

      setMessages(prev => [...prev, mentorMessage])
    } catch (error) {
      console.error('Error getting mentor response:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'mentor',
        content: "Désolé, je rencontre des difficultés techniques. Pouvez-vous réessayer ?",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md h-96 flex flex-col">
      <div className="p-4 border-b border-gray-200 bg-blue-50 rounded-t-lg">
        <div className="flex items-center space-x-2">
          <Bot className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Mentor IA</h3>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">En ligne</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
              message.type === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-900'
            }`}>
              <div className="flex items-start space-x-2">
                {message.type === 'mentor' && <Bot className="w-4 h-4 mt-1 text-blue-600" />}
                {message.type === 'user' && <User className="w-4 h-4 mt-1" />}
                <div className="flex-1">
                  <p className="text-sm">{message.content}</p>
                  
                  {message.response && (
                    <div className="mt-3 space-y-2">
                      {message.response.suggestions.length > 0 && (
                        <div>
                          <div className="flex items-center space-x-1 mb-2">
                            <Lightbulb className="w-4 h-4 text-yellow-500" />
                            <span className="text-xs font-medium text-gray-700">Suggestions :</span>
                          </div>
                          <ul className="text-xs space-y-1">
                            {message.response.suggestions.map((suggestion, index) => (
                              <li key={index} className="flex items-start space-x-1">
                                <span className="text-blue-600">•</span>
                                <span>{suggestion}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {message.response.resources.length > 0 && (
                        <div>
                          <div className="flex items-center space-x-1 mb-2">
                            <ExternalLink className="w-4 h-4 text-green-500" />
                            <span className="text-xs font-medium text-gray-700">Ressources :</span>
                          </div>
                          <div className="space-y-1">
                            {message.response.resources.map((resource, index) => (
                              <a
                                key={index}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-xs text-blue-600 hover:text-blue-800 underline"
                              >
                                {resource.title} ({resource.type})
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="text-xs opacity-75 mt-1">
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <Bot className="w-4 h-4 text-blue-600" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Posez votre question..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputMessage.trim()}
            className="btn-primary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AIMentor