const steps = [
  {
    id: 1,
    title: "Cắt bấc nến trước khi thắp",
    content:
      "Trước mỗi lần sử dụng, hãy cắt bấc nến còn khoảng 0.5 – 0.7 cm để ngọn lửa cháy ổn định, hạn chế khói và giữ hương thơm dễ chịu.",
  },
  {
    id: 2,
    title: "Đặt nến đúng vị trí",
    content:
      "Đặt nến trên bề mặt phẳng, chịu nhiệt tốt và tránh xa các vật dễ cháy như rèm, giấy hoặc nơi có gió mạnh.",
  },
  {
    id: 3,
    title: "Đốt nến lần đầu đúng cách",
    content:
      "Ở lần đốt đầu tiên, nên để nến cháy liên tục từ 1–2 giờ để sáp tan đều trên bề mặt, giúp nến cháy đẹp và không bị lõm sáp.",
  },
  {
    id: 4,
    title: "Kiểm soát thời gian đốt",
    content:
      "Không nên thắp nến quá 3–4 giờ mỗi lần để tránh sáp quá nóng, làm ảnh hưởng đến chất lượng hương và độ bền của cốc nến.",
  },
  {
    id: 5,
    title: "Dập lửa an toàn",
    content:
      "Hãy sử dụng nắp đậy hoặc dụng cụ dập nến chuyên dụng. Không nên thổi trực tiếp hoặc đổ nước lên nến để tránh bắn sáp và tạo khói.",
  },
  {
    id: 6,
    title: "Ngừng sử dụng đúng thời điểm",
    content:
      "Ngừng sử dụng nến khi lượng sáp còn dưới 1 cm để tránh nhiệt độ cao làm nứt hoặc vỡ cốc nến.",
  },
];

const CandleGuidePage = () => {
  return (
    <div className="bg-white text-green-700 px-6 py-12">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold mb-4">
          Hướng Dẫn Sử Dụng Nến Thơm Mây Hạ
        </h1>
        <p className="text-green-600 leading-relaxed">
          Thực hiện đúng cách để nến cháy an toàn, lan tỏa hương thơm tự nhiên
          và giữ trọn trải nghiệm thư giãn.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto space-y-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className="border border-green-100 rounded-xl p-6 hover:bg-green-50 transition"
          >
            <h2 className="text-lg font-semibold mb-2">
              {step.id}. {step.title}
            </h2>
            <p className="text-green-600 leading-relaxed">{step.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandleGuidePage;
