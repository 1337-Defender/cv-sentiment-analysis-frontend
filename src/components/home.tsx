import { motion } from "motion/react";

const Home = () => {
  const devNames = [
    "Chris Rowan D Souza",
    "Mohammed Mahahir",
    "Rahini Sharma",
    "Sithy Ramzia",
    "Mukund Ashrith Varma"
  ]

  return (
    <div className="flex flex-col items-center justify-center w-full h-full gap-8">
      <div className="flex flex-col gap-2 items-center">
        <h1 className="text-6xl font-bold tracking-tight">Customer Sentiment Analysis Kiosk</h1>
        <p className="text-lg">Created for <span className="text-blue-400 font-bold">Nexora Lab</span> by:</p>
      </div>
      <div className="flex flex-row gap-4">
        {
          devNames.map((name) => (
            <motion.div key={name}
                        className="bg-black text-white font-semibold shadow-xl px-4 py-1 rounded-full"
                        animate={{
                          backgroundColor: ["#FF4040", "#40FF40", "#4040FF", "#FF4040"],
                          boxShadow: [
                            "0px 0px 10px #FF0000",
                            "0px 0px 10px #00FF00",
                            "0px 0px 10px #0000FF",
                            "0px 0px 10px #FF0000",
                          ],
                          transition: {
                            duration: 15,
                            repeat: Infinity,
                            repeatType: "loop"
                          }
                        }}
            >
              {name}
            </motion.div>
          ))
        }
      </div>
    </div>
  );
};

export default Home;