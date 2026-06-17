// models.js
export default [
  {
    model: "GPT",
    icon: "/gpt.png",
    premium: false,
    enable: true,
    subModel: [
      { name: "GPT 3.5", premium: false, id: "" },
      { name: "GPT 3.5 Turbo", premium: false, id: "" },
      { name: "GPT 4.1 Mini", premium: false, id: "" },
      { name: "GPT 4.1", premium: true, id: "" },
      { name: "GPT 5 Nano", premium: false, id: "" },
      { name: "GPT 5 Mini", premium: false, id: "" },
      { name: "GPT 5", premium: true, id: "" },
    ],
  },
  {
    model: "Gemini",
    icon: "/gemini.png",
    premium: false,
    enable: true,
    subModel: [
      { name: "Gemini 1.5 Lite", premium: false, id: "" },
      { name: "Gemini 1.5 Pro", premium: true, id: "" },
      { name: "Gemini Ultra", premium: true, id: "" },
    ],
  },
  {
    model: "DeepSeek",
    icon: "/deepseek.png",
    premium: false,
    enable: true,
    subModel: [
      { name: "DeepSeek Coder", premium: false, id: "" },
      { name: "DeepSeek Chat", premium: false, id: "" },
      { name: "DeepSeek V3", premium: true, id: "" },
    ],
  },
  {
    model: "Mistral",
    icon: "/mistral.png",
    premium: false,
    enable: true,
    subModel: [
      { name: "Mistral 7B", premium: false, id: "" },
      { name: "Mixtral 8x7B", premium: false, id: "" },
      { name: "Mistral Large", premium: true, id: "" },
    ],
  },
  {
    model: "Cohere",
    icon: "/cohere.png",
    premium: false,
    enable: true,
    subModel: [
      { name: "Cohere Command R", premium: false, id: "" },
      { name: "Cohere Command R+", premium: true, id: "" },
    ],
  },
  {
    model: "Grok",
    icon: "/grok.png",
    premium: true,
    enable: true,
    subModel: [
      { name: "Grok 1", premium: false, id: "" },
      { name: "Grok 2", premium: true, id: "" },
    ],
  },
  {
    model: "Llama",
    icon: "/llama.png",
    premium: false,
    enable: true,
    subModel: [
      { name: "Llama 2 7B", premium: false, id: "" },
      { name: "Llama 2 13B", premium: false, id: "" },
      { name: "Llama 3 70B", premium: true, id: "" },
    ],
  },
];
