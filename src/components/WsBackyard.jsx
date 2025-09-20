import noplant from "../assets/noplant.png"
import plant from "../assets/plant.png"
import moneyplant from "../assets/moneyplant.png"

function WsBackyard() {

  const features = [
    {
      id: 1,
      title: "Yield Aggregator",
      heading: "One-click yield aggregation",
      text: "Choose multiple stablecoin strategies, diversify in seconds, and optimize your yield without complexity",
      img: noplant,
    },
    {
      id: 2,
      title: "Yield-backed Stablecoin ",
      heading: "Unlock liquidity with BYD",
      text: "Mint BYD against your yield-generating LP tokens to stay liquid and productive at the same time",
      img: plant,
    },
    {
      id: 3,
      title: "Boost DeFi Liquidity",
      heading: "Boost protocols, earn more",
      text: "Your liquidity empowers DeFi — vote for pools, earn bribes, and maximize your rewards.",
      img: moneyplant,
    },
  ];

    return (
    <div className="px-5 relative items-start pb-4 md:px-9 lg:px-20 2xl:px-64"> 
      <div className="relative flex align-center">
        <h2 className="absolute z-10 font-archivo font-bold text-3xl text-gray-900
           md:text-4xl">
          What is Backyard?
        </h2>
       
          {/* MOBILE */}
        <div className="md:hidden">
          <img
            src={noplant}
            alt="noplant img"
            className="absolute left-1/2 -translate-x-1/2 w-48 h-48"
          />

          <div className="relative z-10 pt-40 pb-6">
            
            <div className="flex items-center bg-gray-50 rounded-full p-3 mb-4 gap-8">
              <div className="w-8 h-8 flex items-center justify-center font-archivo font-semibold text-base rounded-full bg-gray-800 text-gray-50">
                1
              </div>
              <span className="font-gilroy font-semibold text-xl tracking-normal text-gray-800">
                Yield Aggregator
              </span>
            </div>


            <div className="bg-gray-50 font-extrabold rounded-3xl p-8">
              <h4 className=" text-gray-800 mb-1 font-archivo font-extrabold text-lg align-middle">
                One-click yield aggregation
              </h4>
              <p className="font-gilroy font-normal text-sm align-middle text-gray-500 ">
                Choose multiple stablecoin strategies, diversify in seconds,
                and optimize your yield without complexity
              </p>
            </div>
          </div>
        </div>

          {/* TABLET */}
        <div className="hidden md:flex lg:hidden items-center pt-20 pb-7">
          <div >
            <div className="flex items-center bg-gray-50 rounded-full p-3 mb-4">
              <div className="absolute left-2.5 w-8 h-8 flex items-center justify-center font-archivo font-semibold text-base rounded-full bg-gray-800 text-gray-50">
                1
              </div>
              <span className="font-gilroy mx-auto font-semibold text-xl tracking-normal text-gray-800">
                Yield Aggregator
              </span>
            </div>

            <div className="bg-gray-50 font-extrabold rounded-3xl p-8">
              <h4 className="text-gray-800 mb-1 font-archivo font-extrabold text-lg align-middle">
                One-click yield aggregation
              </h4>
              <p className="font-gilroy font-normal text-sm align-middle text-gray-500">
                Choose multiple stablecoin strategies, diversify in seconds, and
                optimize your yield without complexity
              </p>
            </div>
          </div>

          <img
            src={noplant}
            alt="tablet img"
            className="ml-14 w-60 h-60"
          />
        </div>

          {/* DESKTOP*/}
        <div className="hidden lg:grid grid-cols-[auto_auto_auto] lg:grid-cols-3 gap-14 pt-11 2xl:px-7 2xl:gap-36">
          {features.map((item) => (
            <div key={item.id} className="relative ">
              <img
                src={item.img}
                alt={`${item.title} img`}
                className="absolute left-1/2 -translate-x-1/2 top-0 w-44 h-44 opacity-80"
              />

              <div className="relative z-10 pt-40">
                <div className="flex items-center bg-gray-50 rounded-full p-3 mb-4 gap-8">
                  <div className="w-8 h-8 flex items-center justify-center font-archivo font-semibold text-base rounded-full bg-gray-800 text-gray-50">
                    {item.id}
                  </div>
                  <span className="font-gilroy font-semibold text-xl tracking-normal text-gray-800">
                    {item.title}
                  </span>
                </div>

                <div className="bg-gray-50 font-extrabold rounded-3xl p-8">
                  <h4 className="text-gray-800 mb-1 font-archivo font-extrabold text-lg align-middle">
                    {item.heading}
                  </h4>
                  <p className="font-gilroy font-normal text-sm align-middle text-gray-500">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 absolute bottom-0 left-8 lg:hidden"> 
          <span className="block h-1 w-7 bg-gray-600 rounded "></span> 
          <span className="block h-1 w-7 bg-gray-300 rounded "></span> 
          <span className="block h-1 w-7 bg-gray-300 rounded "></span> 
        </div> 
      </div>
    </div>
  );
}

export default WsBackyard   