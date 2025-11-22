const CompanyCard = () => {
  return (
    <div className="h-screen flex items-center justify-center ">
      <div className="bg-purple-500 h-120 w-220 flex rounded-2xl">
        <div className="w-1/2 flex flex-col justify-between items-start pl-10">
          <div className="h-1/3 pt-10 font-medium text-2xl ">Super Protech Ltd </div>
          <div className="h-1/3 flex flex-col gap-2">
            <p className="text-white font-bold text-5xl pl-3 ">Company</p>
            <p className="text-white font-bold text-5xl pl-3">Town Hall</p>
            <p className="text-white text-2xl pl-3">January 8,2025</p>
          </div>
          <div className="h-1/3">
            <button className="bg-white text-purple-800 px-16 py-1 rounded-sm mt-16">WATCH FROM HERE</button>
          </div>
        </div>

        <div className="w-1/2 flex items-center justify-center">
          <img
            className="h-100 w-96 border-white rounded-4xl border-10"
            src="https://images.unsplash.com/photo-1763246169636-4127600060b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4M3x8fGVufDB8fHx8fA%3D%3D"
            alt="Animated Image Of Girk"
          />
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;
