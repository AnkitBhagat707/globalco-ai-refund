type Props = {
  role: "user" | "assistant";
  text: string;
};

export default function Message({ role, text }: Props) {
  const isUser = role === "user";

  return (
    <div className={`mb-4 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] whitespace-pre-wrap rounded-xl px-4 py-3 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "border border-gray-300 bg-white text-gray-800"
        }`}
      >
        {text}
      </div>
    </div>
  );
}