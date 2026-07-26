type Props = {
  text: string;
  isUser: boolean;
};

export default function Message({ text, isUser }: Props) {
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-[75%] rounded-xl px-4 py-3 whitespace-pre-wrap shadow-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-white border border-gray-300 text-gray-800"
        }`}
      >
        {text}
      </div>
    </div>
  );
}