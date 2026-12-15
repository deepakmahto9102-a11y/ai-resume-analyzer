function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">
      <div className="text-indigo-600 bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">
        {title}
      </h3>
      <p className="text-slate-500 text-sm leading-6">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;
