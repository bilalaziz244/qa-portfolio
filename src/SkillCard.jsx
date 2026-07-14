const SkillCard = ({ image, title, subtitle }) => {
  return (
    <div className="bg-[#16181D] rounded-2xl p-6 border border-gray-800 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      <img
        src={image}
        alt={title}
        className="w-14 h-14 object-contain mb-5"
      />

      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="text-gray-400 mt-2">
        {subtitle}
      </p>
    </div>
  );
};

export default SkillCard;