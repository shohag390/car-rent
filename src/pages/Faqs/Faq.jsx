const Faq = ({ faq, toggleFAQ, index, isActive }) => {
  return (
    <div onClick={() => toggleFAQ(index)} className={`p-[10px] cursor-pointer`}>
      <h3
        className={`text-[20px] px-[20px] py-[10px] font-semibold flex justify-between items-center rounded-md ${
          isActive ? "bg-[#ff4c30] text-white" : "bg-white"
        }`}
      >
        {faq.question}
        <span>{isActive ? "−" : "+"}</span>
      </h3>
      <div
        className={`overflow-hidden ${
          isActive ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-[20px] pt-[10px] text-justify">{faq.answer}</p>
      </div>
    </div>
  );
};

export default Faq;
