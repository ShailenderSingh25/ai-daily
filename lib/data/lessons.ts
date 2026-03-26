import type { Lesson } from "@/types";

export const lessons: Lesson[] = [
  {
    id: "1",
    slug: "what-is-ai",
    title: "What is Artificial Intelligence",
    description: "A simple definition and why it matters.",
    durationMinutes: 4,
    content: `
      <p>Artificial Intelligence (AI) is technology that lets computers do things that usually need human thinking—like understanding language, recognizing images, or making decisions from data.</p>
      <p>Think of it as giving machines a kind of "smartness." Instead of only following strict rules, AI systems can learn from examples and handle new situations they weren't explicitly programmed for.</p>
      <p>You don't need to be an engineer to use AI. Many tools are built into apps you already use: smart replies in email, recommendations on streaming sites, or assistants that answer questions. Understanding the basics helps you choose the right tools and use them safely.</p>
    `,
    keyTakeaways: [
      "AI lets machines perform tasks that typically require human intelligence.",
      "AI can learn from data and adapt to new situations, not just follow fixed rules.",
      "You can use AI through everyday tools; technical expertise is not required to get started.",
    ],
    order: 1,
  },
  {
    id: "2",
    slug: "ai-vs-ml-vs-dl",
    title: "AI vs Machine Learning vs Deep Learning",
    description: "How these terms relate and what each means.",
    durationMinutes: 4,
    content: `
      <p><strong>Artificial Intelligence (AI)</strong> is the big idea: machines that can do intelligent tasks. It's the broad field that includes everything from simple rule-based systems to advanced systems that learn.</p>
      <p><strong>Machine Learning (ML)</strong> is a way to build AI. Instead of programming every rule by hand, we give the machine lots of examples and it figures out patterns. For example, show it thousands of cat photos and it learns what a cat looks like.</p>
      <p><strong>Deep Learning</strong> is a type of machine learning that uses layers of "neurons" (inspired by the brain) to learn very complex patterns. It powers things like voice assistants, image recognition, and language models like ChatGPT. So: AI is the goal, ML is a key method, and deep learning is one powerful technique within ML.</p>
    `,
    keyTakeaways: [
      "AI is the broad field; machine learning is a way to achieve AI by learning from data.",
      "Deep learning is a type of ML that uses neural networks for complex pattern recognition.",
      "Deep learning powers many modern tools like voice assistants and language models.",
    ],
    order: 2,
  },
  {
    id: "3",
    slug: "how-ml-works",
    title: "How Machine Learning Works",
    description: "Learning from data in simple terms.",
    durationMinutes: 4,
    content: `
      <p>Machine learning works in a simple way: you give the computer lots of examples (data), and it finds patterns or rules that fit those examples. Later, it can apply those patterns to new data it hasn't seen before.</p>
      <p>For instance, to build a system that spots spam emails, you feed it thousands of emails labeled "spam" or "not spam." The algorithm adjusts itself until it gets good at telling the difference. You don't write rules like "if it says 'free money' then spam"—the model learns that kind of pattern from the examples.</p>
      <p>The quality and amount of data matter a lot. Better, representative data usually leads to a better model. That's why training data is so important and why biased or poor data can lead to unfair or inaccurate results.</p>
    `,
    keyTakeaways: [
      "ML learns patterns from examples (data) instead of following hand-written rules.",
      "The model is trained on labeled or structured data, then applied to new, unseen data.",
      "Data quality and quantity strongly affect how well the model performs.",
    ],
    order: 3,
  },
  {
    id: "4",
    slug: "training-data-and-models",
    title: "Training Data and Models",
    description: "What training data is and how it shapes AI.",
    durationMinutes: 4,
    content: `
      <p><strong>Training data</strong> is the set of examples we use to teach an AI system. For a language model, that might be billions of words from books, articles, and the web. For a face-recognition system, it's millions of labeled images of faces.</p>
      <p>The model is the result of training: a set of numbers (parameters) that capture the patterns in the data. When you ask ChatGPT a question, it uses those parameters to generate an answer based on what it learned from the training data.</p>
      <p>What the model can and can't do is largely determined by that data. If the training data is biased, outdated, or limited, the model will reflect those limits. That's why responsible AI work pays close attention to where data comes from and how it's used.</p>
    `,
    keyTakeaways: [
      "Training data is the set of examples used to teach an AI system.",
      "The model is the learned result—parameters that encode patterns from the data.",
      "Model behavior and limitations are strongly influenced by the quality and scope of training data.",
    ],
    order: 4,
  },
  {
    id: "5",
    slug: "neural-networks-explained",
    title: "Neural Networks Explained",
    description: "A simple picture of how neural networks work.",
    durationMinutes: 5,
    content: `
      <p>A neural network is a computing structure inspired by the brain. It's made of layers of small units called "neurons." Each neuron takes in inputs, does a simple calculation, and passes the result to the next layer.</p>
      <p>Information flows from the first layer (input) through one or more "hidden" layers to the last layer (output). For example, in image recognition, the input might be pixel values, and the output might be "cat" or "dog." The hidden layers learn to detect edges, shapes, and then full objects.</p>
      <p>During training, the network adjusts the strength of connections between neurons so that the output gets closer to the right answer. Deep learning uses networks with many layers—hence "deep"—which allows them to learn very complex patterns.</p>
    `,
    keyTakeaways: [
      "Neural networks are built from layers of neurons that process and pass on information.",
      "Data flows from input layer through hidden layers to an output layer.",
      "Training adjusts the connections so the network gets better at the task.",
    ],
    order: 5,
  },
  {
    id: "6",
    slug: "large-language-models",
    title: "What Are Large Language Models",
    description: "What LLMs are and why they're called 'large'.",
    durationMinutes: 4,
    content: `
      <p>Large Language Models (LLMs) are AI systems trained on huge amounts of text. They learn the patterns of human language: grammar, facts, reasoning, and style. When you give them a prompt, they predict what words are likely to come next and generate a response.</p>
      <p>They're "large" because they use enormous neural networks with billions of parameters and are trained on massive datasets (often much of the public web and books). That scale is what allows them to handle a wide range of topics and tasks—from answering questions to writing code or summarizing documents.</p>
      <p>LLMs don't "know" things like a database. They produce text based on patterns in their training data. So they can be very helpful but also make mistakes or "hallucinate" facts. It's important to verify important information.</p>
    `,
    keyTakeaways: [
      "LLMs are trained on huge amounts of text and learn patterns of language and knowledge.",
      "They are 'large' because of big models and massive training datasets.",
      "They generate text by prediction, so outputs should be verified for important use cases.",
    ],
    order: 6,
  },
  {
    id: "7",
    slug: "how-chatgpt-works",
    title: "How ChatGPT Works",
    description: "A simple view of what happens when you chat with ChatGPT.",
    durationMinutes: 4,
    content: `
      <p>When you send a message to ChatGPT, it's added to the conversation as context. The model uses that full context—your message and the previous turns—to predict the next words one at a time, until it produces a complete reply.</p>
      <p>Under the hood, ChatGPT is a large language model (from the GPT family) that was trained on vast amounts of text and then refined with human feedback so its responses are more helpful, accurate, and aligned with user intent. That refinement step helps it follow instructions and stay on topic.</p>
      <p>The model doesn't search the web by default or "remember" past conversations unless that history is in the current chat. Each response is generated based on the model's training and the conversation you're having right now.</p>
    `,
    keyTakeaways: [
      "ChatGPT uses your message and conversation history as context to generate the next words.",
      "It's an LLM refined with human feedback to be more helpful and on-topic.",
      "It generates answers from its training and current chat; it doesn't inherently search the web or remember other sessions.",
    ],
    order: 7,
  },
  {
    id: "8",
    slug: "prompt-engineering-basics",
    title: "Prompt Engineering Basics",
    description: "How to get better results from AI with clearer prompts.",
    durationMinutes: 5,
    content: `
      <p>Prompt engineering is the practice of writing clear, effective instructions (prompts) so that AI tools give you the results you want. You don't need to be a programmer—just think about what you're asking and add a bit of structure.</p>
      <p><strong>Be specific:</strong> "Summarize this report in three bullet points for executives" works better than "Summarize this." <strong>Give context:</strong> Mention your role, audience, or constraints so the output fits your situation. <strong>Iterate:</strong> If the first answer isn't right, refine your prompt or ask for a revision. Treat it like a conversation.</p>
      <p>You can also ask for a format (e.g., table, list, short paragraph), a tone (formal or casual), or a length. Small changes in how you phrase the prompt can make a big difference in quality.</p>
    `,
    keyTakeaways: [
      "Being specific and giving context in your prompt leads to better outputs.",
      "Include audience, format, or constraints when they matter for the result.",
      "Refine your prompt or ask for revisions if the first response isn't what you need.",
    ],
    order: 8,
  },
  {
    id: "9",
    slug: "real-world-applications",
    title: "Real-World Applications of AI",
    description: "Where you already see AI in work and life.",
    durationMinutes: 4,
    content: `
      <p>AI is already part of everyday life. In work: email suggestions, meeting summaries, code assistants for developers, and tools that draft reports or analyze spreadsheets. In consumer apps: recommendations on Netflix or Spotify, maps that predict traffic, and voice assistants like Siri or Alexa.</p>
      <p>Industries from healthcare to finance use AI for things like spotting anomalies in scans, fraud detection, and personalized customer service. The key is that AI augments human work—handling repetitive or data-heavy tasks so people can focus on judgment, creativity, and relationships.</p>
      <p>You can start small: use AI to draft emails, summarize long threads, or brainstorm ideas. Then expand to research summaries, first drafts, or analysis. Focus on high-impact or tedious tasks where a good tool can save time and improve consistency.</p>
    `,
    keyTakeaways: [
      "AI is used in many areas: productivity tools, recommendations, healthcare, finance, and more.",
      "AI often augments human work by handling repetition and data-heavy tasks.",
      "Starting with small, high-impact use cases is a practical way to adopt AI.",
    ],
    order: 9,
  },
  {
    id: "10",
    slug: "risks-and-limitations",
    title: "Risks and Limitations of AI",
    description: "What to watch for when using AI.",
    durationMinutes: 5,
    content: `
      <p>AI can make mistakes, "hallucinate" facts, or reflect bias from its training data. It doesn't truly "understand" in the way humans do—it predicts patterns. So always verify important information and don't rely on it alone for critical decisions.</p>
      <p>Privacy and security matter. Many AI tools send your input to the cloud. Check your organization's policy and the tool's terms before using sensitive or confidential data. Prefer approved or enterprise options when handling personal or regulated information.</p>
      <p>AI can also be misused—for deepfakes, misinformation, or replacing human judgment in areas where fairness and accountability matter. Using AI responsibly means being aware of these risks, verifying outputs, and applying human judgment where it matters most.</p>
    `,
    keyTakeaways: [
      "AI can make mistakes, hallucinate, or reflect bias; verify important information.",
      "Consider privacy and data policies before using sensitive data with AI tools.",
      "Use AI to support, not replace, human judgment in critical or high-stakes situations.",
    ],
    order: 10,
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((l) => l.slug === slug);
}

export function getNextLesson(current: Lesson): Lesson | null {
  const index = lessons.findIndex((l) => l.id === current.id);
  if (index < 0 || index >= lessons.length - 1) return null;
  return lessons[index + 1] ?? null;
}

export function getNextIncompleteLessonSlug(completedLessonIds: string[]): string | null {
  const completedSet = new Set(completedLessonIds);
  const next = lessons.find((l) => !completedSet.has(l.id));
  return next ? next.slug : null;
}
