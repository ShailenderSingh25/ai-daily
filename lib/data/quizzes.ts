import type { Quiz } from "@/types";

export const quizzes: Quiz[] = [
  {
    lessonId: "1",
    questions: [
      { id: "1-q1", questionText: "What does AI typically help machines do?", options: ["Only calculations", "Tasks that usually need human intelligence", "Only follow fixed rules", "Replace all human work"], correctIndex: 1 },
      { id: "1-q2", questionText: "Do you need to be an engineer to use AI?", options: ["Yes, always", "No, many tools are built into apps you use", "Only for advanced tasks", "Only in tech companies"], correctIndex: 1 },
      { id: "1-q3", questionText: "AI can learn from examples and handle new situations.", options: ["False, it only follows fixed rules", "True", "Only in research labs", "Only for simple tasks"], correctIndex: 1 },
      { id: "1-q4", questionText: "Understanding AI basics helps you:", options: ["Only if you code", "Choose the right tools and use them safely", "Only in science", "Only for automation"], correctIndex: 1 },
      { id: "1-q5", questionText: "AI is best described as:", options: ["A single product", "Technology that enables intelligent behavior in machines", "Only chatbots", "Only for scientists"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "2",
    questions: [
      { id: "2-q1", questionText: "How does machine learning relate to AI?", options: ["They are the same thing", "ML is a way to build AI by learning from data", "AI is a type of ML", "They are unrelated"], correctIndex: 1 },
      { id: "2-q2", questionText: "Deep learning is best described as:", options: ["The same as AI", "A type of ML that uses neural networks", "Only for images", "Not used in practice"], correctIndex: 1 },
      { id: "2-q3", questionText: "What does deep learning power?", options: ["Only calculators", "Voice assistants, image recognition, and language models", "Only databases", "Only games"], correctIndex: 1 },
      { id: "2-q4", questionText: "Which statement is true?", options: ["AI and ML are the same", "ML is a method to achieve AI", "Deep learning is not part of ML", "AI does not use data"], correctIndex: 1 },
      { id: "2-q5", questionText: "Neural networks in deep learning are inspired by:", options: ["Calculators", "The human brain", "Databases", "Rule-based systems"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "3",
    questions: [
      { id: "3-q1", questionText: "How does machine learning learn?", options: ["By following hand-written rules only", "By finding patterns in examples (data)", "By searching the web", "By asking humans every time"], correctIndex: 1 },
      { id: "3-q2", questionText: "For a spam detector, the model is trained on:", options: ["No data", "Emails labeled as spam or not spam", "Only one example", "Only rules"], correctIndex: 1 },
      { id: "3-q3", questionText: "What strongly affects how well an ML model performs?", options: ["Only the programming language", "Quality and amount of training data", "Only the computer speed", "Only the number of programmers"], correctIndex: 1 },
      { id: "3-q4", questionText: "After training, the model can be applied to:", options: ["Only the training data", "New, unseen data", "Only one type of input", "Nothing"], correctIndex: 1 },
      { id: "3-q5", questionText: "Who writes the patterns the model uses?", options: ["Only humans, line by line", "The algorithm learns them from data", "Only at the start", "Only for simple tasks"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "4",
    questions: [
      { id: "4-q1", questionText: "Training data is:", options: ["The output of the model", "The set of examples used to teach an AI system", "Only test data", "Only numbers"], correctIndex: 1 },
      { id: "4-q2", questionText: "The model is best described as:", options: ["The raw data", "The learned result—parameters that encode patterns", "Only the code", "Only the hardware"], correctIndex: 1 },
      { id: "4-q3", questionText: "Model behavior is strongly influenced by:", options: ["Only the programmer's mood", "Quality and scope of training data", "Only the computer", "Only the user interface"], correctIndex: 1 },
      { id: "4-q4", questionText: "If training data is biased, the model may:", options: ["Always be fair", "Reflect that bias", "Ignore the data", "Stop working"], correctIndex: 1 },
      { id: "4-q5", questionText: "Parameters in a model represent:", options: ["Only file names", "Patterns learned from the data", "Only user settings", "Only the number of examples"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "5",
    questions: [
      { id: "5-q1", questionText: "A neural network is made of:", options: ["Only one layer", "Layers of units called neurons", "Only input and output", "Only software"], correctIndex: 1 },
      { id: "5-q2", questionText: "Information in a neural network flows:", options: ["Only backward", "From input layer through hidden layers to output", "Randomly", "Only once"], correctIndex: 1 },
      { id: "5-q3", questionText: "During training, the network adjusts:", options: ["Only the input", "The strength of connections between neurons", "Only the output", "Only the number of layers"], correctIndex: 1 },
      { id: "5-q4", questionText: "Deep learning uses networks with:", options: ["Only one layer", "Many layers", "No hidden layers", "Only output layers"], correctIndex: 1 },
      { id: "5-q5", questionText: "Hidden layers help the network learn:", options: ["Only simple rules", "Progressively more complex patterns", "Only the last step", "Nothing"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "6",
    questions: [
      { id: "6-q1", questionText: "Large Language Models (LLMs) are trained on:", options: ["Only one book", "Huge amounts of text", "Only code", "Only numbers"], correctIndex: 1 },
      { id: "6-q2", questionText: "LLMs generate text by:", options: ["Searching the web", "Predicting what words are likely to come next", "Copying from a database", "Asking humans"], correctIndex: 1 },
      { id: "6-q3", questionText: "They are called 'large' because of:", options: ["Only the name", "Enormous models and massive training datasets", "Only the output length", "Only one company"], correctIndex: 1 },
      { id: "6-q4", questionText: "LLMs 'know' things by:", options: ["Storing facts like a database", "Patterns in their training data", "Searching in real time", "Only when connected to the internet"], correctIndex: 1 },
      { id: "6-q5", questionText: "For important information from an LLM, you should:", options: ["Always trust it", "Verify the information", "Never use it", "Only use the first sentence"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "7",
    questions: [
      { id: "7-q1", questionText: "When you send a message to ChatGPT, it uses:", options: ["Only that message", "Your message and the conversation context", "Only the last word", "Only the web"], correctIndex: 1 },
      { id: "7-q2", questionText: "ChatGPT generates its response by:", options: ["Searching the web first", "Predicting the next words based on context", "Copying from a fixed list", "Asking another AI"], correctIndex: 1 },
      { id: "7-q3", questionText: "Human feedback in training helps ChatGPT be:", options: ["Faster only", "More helpful and on-topic", "Smaller only", "Older only"], correctIndex: 1 },
      { id: "7-q4", questionText: "By default, ChatGPT does not:", options: ["Generate text", "Remember past conversations outside the current chat", "Use your message", "Use context"], correctIndex: 1 },
      { id: "7-q5", questionText: "Each response is based on:", options: ["Only the web", "The model's training and the current conversation", "Only the first message", "Only other users"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "8",
    questions: [
      { id: "8-q1", questionText: "Being specific in a prompt typically:", options: ["Makes no difference", "Leads to better results", "Slows down the AI", "Only works for experts"], correctIndex: 1 },
      { id: "8-q2", questionText: "Giving context (e.g., audience or role) helps because:", options: ["It doesn't", "The output can fit your situation better", "AI ignores it", "Only in long prompts"], correctIndex: 1 },
      { id: "8-q3", questionText: "If the first response isn't right, you should:", options: ["Give up", "Refine your prompt or ask for a revision", "Switch tools immediately", "Assume the AI is broken"], correctIndex: 1 },
      { id: "8-q4", questionText: "Prompt engineering is best treated as:", options: ["A one-time command", "A conversation where you iterate", "Only for developers", "Unnecessary"], correctIndex: 1 },
      { id: "8-q5", questionText: "You can ask the AI for:", options: ["Only one format", "A specific format, tone, or length", "Only yes/no", "Only long answers"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "9",
    questions: [
      { id: "9-q1", questionText: "AI in the workplace can help with:", options: ["Only coding", "Email suggestions, summaries, drafting, and analysis", "Only games", "Only replacing people"], correctIndex: 1 },
      { id: "9-q2", questionText: "AI often augments human work by:", options: ["Replacing all decisions", "Handling repetitive or data-heavy tasks", "Only in research", "Only in one industry"], correctIndex: 1 },
      { id: "9-q3", questionText: "A practical way to start using AI is:", options: ["Automate everything at once", "Start with small, high-impact use cases", "Wait until you're an expert", "Only read about it"], correctIndex: 1 },
      { id: "9-q4", questionText: "Industries using AI include:", options: ["Only tech", "Healthcare, finance, productivity, and many others", "None yet", "Only entertainment"], correctIndex: 1 },
      { id: "9-q5", questionText: "AI can help with:", options: ["Only one task", "Drafts, summaries, brainstorming, and analysis", "Only images", "Only voice"], correctIndex: 1 },
    ],
  },
  {
    lessonId: "10",
    questions: [
      { id: "10-q1", questionText: "AI can sometimes:", options: ["Never make mistakes", "Make mistakes or hallucinate facts", "Only make typos", "Only err in math"], correctIndex: 1 },
      { id: "10-q2", questionText: "Before using sensitive data with AI, you should:", options: ["Use any tool", "Check your organization's policy and the tool's terms", "Only use free tools", "Never use AI"], correctIndex: 1 },
      { id: "10-q3", questionText: "For critical decisions, you should:", options: ["Rely only on AI", "Apply human judgment and verify", "Never use AI", "Only use one model"], correctIndex: 1 },
      { id: "10-q4", questionText: "AI can reflect bias from:", options: ["Only the user", "Its training data", "Only the interface", "Only one country"], correctIndex: 1 },
      { id: "10-q5", questionText: "Using AI responsibly includes:", options: ["Ignoring risks", "Verifying outputs and applying human judgment where it matters", "Only using one tool", "Only in low-stakes cases"], correctIndex: 1 },
    ],
  },
];

export function getQuizByLessonId(lessonId: string): Quiz | undefined {
  return quizzes.find((q) => q.lessonId === lessonId);
}
