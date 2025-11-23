import React, { useState, useEffect, useRef } from 'react';
import { Send, Play, RotateCcw, Settings, User, X, Trophy, TrendingUp, BookOpen, Code2, Zap, MessageSquare, CheckCircle } from 'lucide-react';
import './FCodeMVP.css';

const FCodeMVP = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [hasSelectedMode, setHasSelectedMode] = useState(false);
  const [learningMode, setLearningMode] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('Ready to run your code!');
  const [isRunning, setIsRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showDiscussion, setShowDiscussion] = useState(false);
  const [currentProblem, setCurrentProblem] = useState(null);
  const [coachingMode, setCoachingMode] = useState('adaptive');
  const [userStats, setUserStats] = useState({
    problemsSolved: 0,
    streak: 0,
    rank: 4,
    points: 0
  });
  const [discussions, setDiscussions] = useState([
    { user: 'CodeMaster', text: 'Try using a hash map for O(n) time complexity!', likes: 12 },
    { user: 'AlgoQueen', text: 'Here is a hint: think about the two-pointer approach', likes: 8 }
  ]);
  
  const messagesEndRef = useRef(null);

  const languages = [
    { 
      id: 'python', 
      name: 'Python', 
      icon: '🐍', 
      color: 'blue', 
      description: 'Perfect for beginners - clean, readable, powerful',
      demo: 'print("Hello World")\nfor i in range(5):\n    print(i)',
      useCase: 'Web dev, Data Science, AI/ML, Automation'
    },
    { 
      id: 'javascript', 
      name: 'JavaScript', 
      icon: '🟨', 
      color: 'yellow', 
      description: 'Essential for web development and interactive sites',
      demo: 'console.log("Hello World");\nfor(let i=0; i<5; i++) {\n  console.log(i);\n}',
      useCase: 'Frontend, Backend (Node.js), Mobile Apps'
    },
    { 
      id: 'java', 
      name: 'Java', 
      icon: '☕', 
      color: 'red', 
      description: 'Enterprise-grade, object-oriented programming',
      demo: 'System.out.println("Hello");\nfor(int i=0; i<5; i++) {\n  System.out.println(i);\n}',
      useCase: 'Enterprise Apps, Android, Big Systems'
    },
    { 
      id: 'cpp', 
      name: 'C++', 
      icon: '⚡', 
      color: 'purple', 
      description: 'High-performance, system-level programming',
      demo: 'cout << "Hello" << endl;\nfor(int i=0; i<5; i++) {\n  cout << i << endl;\n}',
      useCase: 'Game Engines, Operating Systems, Performance'
    },
    { 
      id: 'csharp', 
      name: 'C#', 
      icon: '🎮', 
      color: 'green', 
      description: 'Game development and Microsoft stack',
      demo: 'Console.WriteLine("Hello");\nfor(int i=0; i<5; i++) {\n  Console.WriteLine(i);\n}',
      useCase: 'Unity Games, Windows Apps, .NET'
    },
    { 
      id: 'go', 
      name: 'Go', 
      icon: '🔵', 
      color: 'cyan', 
      description: 'Modern, fast, built for cloud services',
      demo: 'fmt.Println("Hello")\nfor i:=0; i<5; i++ {\n  fmt.Println(i)\n}',
      useCase: 'Cloud Services, Microservices, DevOps'
    }
  ];

  const problems = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      description: 'Given an array of integers, return indices of two numbers that add up to a target.',
      example: 'Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: nums[0] + nums[1] = 9',
      starterCode: 'def two_sum(nums, target):\n    # Write your solution here\n    pass\n\n# Test\nprint(two_sum([2,7,11,15], 9))',
      points: 10
    },
    {
      id: 2,
      title: 'Reverse String',
      difficulty: 'Easy',
      description: 'Write a function that reverses a string.',
      example: 'Input: "hello"\nOutput: "olleh"',
      starterCode: 'def reverse_string(s):\n    # Write your solution here\n    pass\n\n# Test\nprint(reverse_string("hello"))',
      points: 5
    },
    {
      id: 3,
      title: 'FizzBuzz',
      difficulty: 'Easy',
      description: 'Print numbers 1 to n. For multiples of 3 print "Fizz", for multiples of 5 print "Buzz", for both print "FizzBuzz".',
      example: 'Input: n = 15\nOutput: 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz',
      starterCode: 'def fizz_buzz(n):\n    # Write your solution here\n    pass\n\n# Test\nfizz_buzz(15)',
      points: 10
    },
    {
      id: 4,
      title: 'Palindrome Check',
      difficulty: 'Easy',
      description: 'Check if a string is a palindrome (reads same forwards and backwards).',
      example: 'Input: "racecar"\nOutput: True',
      starterCode: 'def is_palindrome(s):\n    # Write your solution here\n    pass\n\n# Test\nprint(is_palindrome("racecar"))',
      points: 10
    },
    {
      id: 5,
      title: 'Maximum Subarray',
      difficulty: 'Medium',
      description: 'Find the contiguous subarray with the largest sum.',
      example: 'Input: [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: [4,-1,2,1] has sum 6',
      starterCode: 'def max_subarray(nums):\n    # Write your solution here\n    pass\n\n# Test\nprint(max_subarray([-2,1,-3,4,-1,2,1,-5,4]))',
      points: 20
    }
  ];

  const leaderboardData = [
    { rank: 1, name: 'CodeMaster', points: 2450, solved: 156 },
    { rank: 2, name: 'AlgoQueen', points: 2180, solved: 142 },
    { rank: 3, name: 'ByteWarrior', points: 1950, solved: 128 },
    { rank: 4, name: userName || 'You', points: userStats.points, solved: userStats.problemsSolved, isUser: true },
    { rank: 5, name: 'StackOverflow', points: 1720, solved: 115 }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (learningMode === 'coaching' && currentLanguage && messages.length === 0) {
      setTimeout(() => {
        const greeting = `Hi ${userName}! 👋 I'm your Python coach.\n\nI'll guide you step-by-step through learning Python. I adapt to YOUR pace and learning style.\n\nLet's start with the absolute basics!\n\n📚 LESSON 1: Variables\n\nVariables are like labeled boxes that store information.\n\nTry this in the editor:\nname = "Alex"\nage = 25\nprint(name)\nprint(age)\n\nClick Run when ready!`;
        setMessages([{ role: 'assistant', content: greeting }]);
      }, 500);
    }
  }, [learningMode, currentLanguage, userName, messages.length]);

  const handleLogin = () => {
    if (userName.trim().length > 0) {
      setIsLoggedIn(true);
    } else {
      alert('Please enter your name!');
    }
  };

  const handleModeSelect = (mode) => {
    setLearningMode(mode);
  };

  const handleLanguageSelect = (langId) => {
    setCurrentLanguage(langId);
    setHasSelectedMode(true);
    const codeTemplate = getCodeTemplate(langId);
    setCode(codeTemplate);
  };

  const handleProblemSelect = (problem) => {
    setCurrentProblem(problem);
    setCode(problem.starterCode);
    setOutput('Ready to solve this challenge!');
  };

  const getCodeTemplate = (langId) => {
    if (learningMode === 'coaching') {
      return '# Write your Python code here\n# The coach will guide you!\n';
    }
    return '# Choose a problem from the list to start!\n';
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMsg = { role: 'user', content: inputMessage };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputMessage;
    setInputMessage('');

    setTimeout(() => {
      const response = generateCoachResponse(currentInput);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    }, 800);
  };

  const generateCoachResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('next') || input.includes('continue')) {
      return `Great! Let's move to the next concept.\n\n📚 LESSON 2: Loops\n\nLoops help you repeat actions without writing the same code multiple times.\n\nTry this:\nfor i in range(5):\n    print(i)\n\nThis prints 0, 1, 2, 3, 4\n\nNow YOUR TURN:\nPrint the numbers 1 to 10!`;
    }
    
    if (input.includes('help') || input.includes('stuck')) {
      return `No problem! Let me help:\n\n1. Read the instructions carefully\n2. Break it into small steps\n3. Try one line at a time\n\nWhat specifically is confusing? I'll explain it differently!`;
    }
    
    if (input.includes('explain') || input.includes('understand')) {
      return `Let me explain more simply:\n\nThink of it like this:\n• Variables = labeled boxes for storing things\n• Loops = doing something multiple times\n• Functions = recipes you can reuse\n\nWhich part should I explain better?`;
    }
    
    return `Good question! ${coachingMode === 'supportive' ? '🌟 Take your time!' : '💪 Keep going!'}\n\nLet me know:\n• "next" - Move to next lesson\n• "help" - Get assistance\n• "explain" - Understand better\n\nWhat would you like?`;
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running...');
    
    setTimeout(() => {
      try {
        let result = simulateCodeExecution(code);
        
        if (result) {
          setOutput(`✅ Success!\n\n${result}`);
          
          if (learningMode === 'challenge' && currentProblem) {
            setUserStats(prev => ({
              ...prev,
              problemsSolved: prev.problemsSolved + 1,
              points: prev.points + currentProblem.points
            }));
            
            setTimeout(() => {
              alert(`🎉 Problem solved! +${currentProblem.points} points`);
            }, 500);
          } else if (learningMode === 'coaching') {
            addCoachFeedback();
          }
        } else {
          setOutput('Code executed!\n\n(Add print statements to see output)');
        }
      } catch (error) {
        setOutput(`❌ Error: ${error.message}`);
      }
      setIsRunning(false);
    }, 1000);
  };

  const simulateCodeExecution = (code) => {
    let result = '';
    const lines = code.split('\n');
    
    for (let line of lines) {
      line = line.trim();
      if (line.startsWith('print(')) {
        const content = line.match(/print\((.*)\)/)?.[1];
        if (content) {
          let value = content.replace(/["']/g, '');
          const varMatches = code.matchAll(/(\w+)\s*=\s*["'](.*)["']/g);
          for (const match of varMatches) {
            value = value.replace(new RegExp(match[1], 'g'), match[2]);
          }
          const numMatches = code.matchAll(/(\w+)\s*=\s*(\d+)/g);
          for (const match of numMatches) {
            value = value.replace(new RegExp(match[1], 'g'), match[2]);
          }
          result += value + '\n';
        }
      }
      
      if (line.startsWith('for i in range(')) {
        const rangeMatch = line.match(/range\((\d+)\)/);
        if (rangeMatch) {
          const end = parseInt(rangeMatch[1]);
          for (let i = 0; i < end; i++) {
            result += i + '\n';
          }
        }
      }
    }
    
    return result;
  };

  const addCoachFeedback = () => {
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Excellent! Your code works! 🎉\n\nYou're getting the hang of this. Ready to learn something new?\n\nType "next" to continue!`
      }]);
    }, 1500);
  };

  const handleResetCode = () => {
    if (learningMode === 'challenge' && currentProblem) {
      setCode(currentProblem.starterCode);
    } else {
      setCode(getCodeTemplate(currentLanguage));
    }
    setOutput('Ready to run your code!');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isLoggedIn) {
        handleLogin();
      } else if (learningMode === 'coaching') {
        handleSendMessage();
      }
    }
  };

  const addDiscussion = () => {
    if (inputMessage.trim()) {
      setDiscussions(prev => [
        { user: userName, text: inputMessage, likes: 0 },
        ...prev
      ]);
      setInputMessage('');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">💻</div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">F-CODE</h1>
            <p className="text-gray-600">Learn to code with AI coaching</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your name?
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                onKeyDown={handleKeyPress}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your name"
                autoFocus
              />
            </div>
            
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Start Learning
            </button>
          </div>
          
          <p className="text-center text-sm text-gray-500 mt-6">
            AI-powered coaching • Practice challenges • Compete globally
          </p>
        </div>
      </div>
    );
  }

  if (!learningMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto pt-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome, {userName}! 👋</h1>
            <p className="text-gray-600 text-lg">Choose your learning path</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div
              onClick={() => handleModeSelect('coaching')}
              className="bg-white rounded-2xl p-8 shadow-xl cursor-pointer hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">🎓</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Coaching Mode</h2>
              <p className="text-gray-600 mb-4">
                AI takes the initiative! Perfect for beginners. The coach teaches you step-by-step, adapts to your pace, and guides your entire journey.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  <span>AI starts teaching immediately</span>
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span>Adapts to your learning style</span>
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span>Tracks progress and weaknesses</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                  <span>Chat with AI anytime</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                Start Coaching Mode
              </button>
            </div>

            <div
              onClick={() => handleModeSelect('challenge')}
              className="bg-white rounded-2xl p-8 shadow-xl cursor-pointer hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">🚀</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Challenge Mode</h2>
              <p className="text-gray-600 mb-4">
                For experienced coders! Solve problems, compete on leaderboards, share solutions with the community. No AI coach - just you and the challenges.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-purple-600" />
                  <span>Browse problem library</span>
                </li>
                <li className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-purple-600" />
                  <span>Climb global leaderboard</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-purple-600" />
                  <span>Discuss solutions with others</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600" />
                  <span>Track solved problems</span>
                </li>
              </ul>
              <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-medium">
                Start Challenge Mode
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hasSelectedMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 overflow-y-auto">
        <div className="max-w-6xl mx-auto py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {learningMode === 'coaching' ? 'Choose Your Learning Language' : 'Select Your Language'}
            </h2>
            <p className="text-gray-600">
              {learningMode === 'coaching' 
                ? 'See what each language does with live examples!' 
                : 'Pick a language to start solving challenges'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map(lang => (
              <div
                key={lang.id}
                onClick={() => handleLanguageSelect(lang.id)}
                className="bg-white rounded-xl p-6 cursor-pointer transition hover:shadow-2xl hover:-translate-y-1 border-2 border-gray-200 hover:border-blue-400"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{lang.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{lang.name}</h3>
                    <p className="text-xs text-gray-500">{lang.useCase}</p>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{lang.description}</p>
                
                <div className="bg-gray-900 rounded-lg p-3 mb-4">
                  <pre className="text-xs text-green-400 font-mono overflow-x-auto">
                    {lang.demo}
                  </pre>
                </div>
                
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                  Learn {lang.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (learningMode === 'coaching') {
    return (
      <div className="h-screen flex flex-col bg-gray-50">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-blue-600">F-CODE</h1>
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-lg">
              <span className="text-2xl">🐍</span>
              <span className="font-medium text-gray-700">Python</span>
              <span className="text-xs text-blue-600">• Coaching Mode</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
              <User className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">{userName}</span>
            </div>
          </div>
        </header>

        {showSettings && (
          <div className="absolute top-16 right-6 bg-white rounded-lg shadow-xl p-6 w-80 z-50 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Coach Settings</h3>
              <button onClick={() => setShowSettings(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Coaching Style
              </label>
              <select
                value={coachingMode}
                onChange={(e) => setCoachingMode(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="adaptive">Adaptive (learns from you)</option>
                <option value="supportive">Supportive (patient)</option>
                <option value="direct">Direct (fast-paced)</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex-1 grid grid-cols-12 gap-4 p-4 overflow-hidden">
          <div className="col-span-3 bg-white rounded-lg shadow-lg flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-bold text-gray-800">💬 AI Coach</h2>
              <p className="text-xs text-gray-500 mt-1">Learning with you</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg p-3 ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="text-xs opacity-75 mb-1">🤖 Coach</div>
                    )}
                    <div className="text-sm whitespace-pre-line">{msg.content}</div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask coach anything..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="col-span-6 bg-white rounded-lg shadow-lg flex flex-col">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-800">📝 Code Editor</h2>
                <p className="text-xs text-gray-500 mt-1">Follow coach instructions</p>
              </div>
              <button
                onClick={handleResetCode}
                className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
            
            <div className="flex-1 overflow-hidden">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full p-4 font-mono text-sm resize-none focus:outline-none bg-gray-50"
                spellCheck={false}
              />
            </div>
            
            <div className="p-4 border-t">
              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Play className="w-4 h-4" />
                {isRunning ? 'Running...' : 'Run Code'}
              </button>
            </div>
          </div>

          <div className="col-span-3 bg-white rounded-lg shadow-lg flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-bold text-gray-800">▶️ Console</h2>
              <p className="text-xs text-gray-500 mt-1">Output</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 bg-gray-900 text-green-400 font-mono text-sm">
              <pre className="whitespace-pre-wrap">{output}</pre>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-purple-600">F-CODE</h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-purple-100 rounded-lg">
            <span className="text-2xl">🐍</span>
            <span className="font-medium text-gray-700">Python</span>
            <span className="text-xs text-purple-600">• Challenge Mode</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-yellow-100 rounded-lg">
            <Trophy className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-bold text-gray-700">{userStats.points} pts</span>
          </div>
          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Trophy className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <User className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">{userName}</span>
          </div>
        </div>
      </header>

      {showLeaderboard && (
        <div className="absolute top-16 right-6 bg-white rounded-lg shadow-xl p-6 w-96 z-50 border border-gray-200 max-h-[500px] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Global Leaderboard
            </h3>
            <button onClick={() => setShowLeaderboard(false)}>
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-2">
            {leaderboardData.map((user, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  user.isUser ? 'bg-purple-50 border-2 border-purple-300' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${
                    user.rank === 1 ? 'text-yellow-600' :
                    user.rank === 2 ? 'text-gray-500' :
                    user.rank === 3 ? 'text-orange-600' :
                    'text-gray-600'
                  }`}>
                    #{user.rank}
                  </span>
                  <div>
                    <div className="font-medium text-gray-800">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.solved} solved</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-800">{user.points}</div>
                  <div className="text-xs text-gray-500">points</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 grid grid-cols-12 gap-4 p-4 overflow-hidden">
        <div className="col-span-3 bg-white rounded-lg shadow-lg flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-800">📋 Problems</h2>
            <p className="text-xs text-gray-500 mt-1">{problems.length} challenges</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {problems.map(problem => (
              <div
                key={problem.id}
                onClick={() => handleProblemSelect(problem)}
                className={`p-3 border-2 rounded-lg cursor-pointer transition hover:shadow-md ${
                  currentProblem?.id === problem.id 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-800 text-sm">{problem.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    problem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {problem.difficulty}
                  </span>
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{problem.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-purple-600 font-medium">+{problem.points} points</span>
                  {userStats.problemsSolved > problem.id - 1 && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 bg-white rounded-lg shadow-lg flex flex-col">
          {currentProblem ? (
            <>
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-gray-800">{currentProblem.title}</h2>
                  <span className={`text-sm px-3 py-1 rounded ${
                    currentProblem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    currentProblem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {currentProblem.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{currentProblem.description}</p>
                <div className="mt-3 p-3 bg-gray-50 rounded text-xs font-mono text-gray-700 whitespace-pre-line">
                  {currentProblem.example}
                </div>
              </div>
              
              <div className="flex-1 overflow-hidden">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-full p-4 font-mono text-sm resize-none focus:outline-none bg-gray-50"
                  spellCheck={false}
                />
              </div>
              
              <div className="p-4 border-t border-gray-200 flex gap-2">
                <button
                  onClick={handleResetCode}
                  className="px-4 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Play className="w-4 h-4" />
                  {isRunning ? 'Running...' : 'Submit Solution'}
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Code2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium">Select a problem to start</p>
                <p className="text-sm">Choose from the list on the left</p>
              </div>
            </div>
          )}
        </div>

        <div className="col-span-3 bg-white rounded-lg shadow-lg flex flex-col">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setShowDiscussion(false)}
              className={`flex-1 p-3 text-sm font-medium ${
                !showDiscussion ? 'bg-gray-50 border-b-2 border-purple-600' : 'text-gray-600'
              }`}
            >
              Console
            </button>
            <button
              onClick={() => setShowDiscussion(true)}
              className={`flex-1 p-3 text-sm font-medium ${
                showDiscussion ? 'bg-gray-50 border-b-2 border-purple-600' : 'text-gray-600'
              }`}
            >
              Discussion
            </button>
          </div>

          {!showDiscussion ? (
            <div className="flex-1 overflow-y-auto p-4 bg-gray-900 text-green-400 font-mono text-sm">
              <pre className="whitespace-pre-wrap">{output}</pre>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {discussions.map((disc, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-800">{disc.user}</span>
                      <button className="text-xs text-gray-500 hover:text-purple-600">
                        ❤️ {disc.likes}
                      </button>
                    </div>
                    <p className="text-sm text-gray-700">{disc.text}</p>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addDiscussion()}
                    placeholder="Share your thoughts..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                  <button
                    onClick={addDiscussion}
                    className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FCodeMVP;