import {useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import ZoneSelector from "@/components/zone-selector.tsx";
import FeedbackForm from "@/components/feedback-form.tsx";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";
import About from "@/components/about.tsx";
import {motion, AnimatePresence} from "motion/react";
import Home from "@/components/home.tsx";
import {FlipWords} from "@/components/ui/flipwords.tsx";

export type FeedbackStep = 'cta' | 'zone-select' | 'feedback';

const MotionButton = motion(Button);

const FeedbackRoot = () => {
  const [feedbackStep, setFeedbackStep] = useState<FeedbackStep>('cta');
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('feedback');
  const pulseGlows = feedbackStep === "cta";

  const changeFeedbackStep = (step: FeedbackStep) => {
    setFeedbackStep(step);
  }

  // Control pulsing animation of the top and bottom glow
  const glowVariants = {
    pulse: {
      scale: [1, 1.12, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 8,
        repeat: Infinity,
        repeatType: "mirror",
        ease: [0.45, 0, 0.55, 1],
      },
    },
    topStatic: {
      scale: 0.7,
      opacity: 0.3,
      transition: {duration: 1, ease: [0.45, 0, 0.55, 1]},
    },
    bottomStatic: {
      scale: 0.7,
      opacity: 0.3,
      transition: {duration: 1, ease: [0.45, 0, 0.55, 1]},
    },
  };

  // Controls fade in fade out animation of content when feedbackStep changes
  const stepVariants = {
    initial: {opacity: 0},
    animate: {opacity: 1, transition: {duration: 0.35}},
    exit: {opacity: 0, transition: {duration: 0.25}},
  };

  // Controls fade in fade out animation for tab content
  const tabContentVariants = {
    initial: {opacity: 0, y: 10},
    animate: {opacity: 1, y: 0, transition: {duration: 0.3}},
    exit: {opacity: 0, y: -10, transition: {duration: 0.2}},
  };

  return (
    <div className="relative flex flex-1 flex-col h-screen overflow-hidden">
      {/* Top orange glow */}
      {/*<motion.img*/}
      {/*  src="/glow.png" // <--- Your exported blur image*/}
      {/*  alt="glow"*/}
      {/*  className="absolute top-[-40%] left-1/2 -translate-x-1/2 w-screen max-w-none -z-10 pointer-events-none select-none"*/}
      {/*  variants={glowVariants}*/}
      {/*  animate={pulseGlows ? "pulse" : "topStatic"}*/}
      {/*  // Forces the browser to treat this as a texture, not a calculation*/}
      {/*  style={{willChange: "transform, opacity"}}*/}
      {/*/>*/}
      {/*/!* Bottom orange glow *!/*/}
      {/*<motion.img*/}
      {/*  src="/glow.png" // <--- Your exported blur image*/}
      {/*  alt="glow"*/}
      {/*  className="absolute bottom-[-40%] left-1/2 -translate-x-1/2 w-screen max-w-none -z-10 pointer-events-none select-none"*/}
      {/*  variants={glowVariants}*/}
      {/*  animate={pulseGlows ? "pulse" : "bottomStatic"}*/}
      {/*  // Forces the browser to treat this as a texture, not a calculation*/}
      {/*  style={{willChange: "transform, opacity"}}*/}
      {/*/>*/}
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-t from-black/70 to-transparent -z-1 pointer-events-none select-none">

      </div>
      <video className="absolute top-0 left-0 w-full h-full object-cover -z-2" autoPlay loop muted playsInline>
        <source src='/animation.webm' type='video/webm'/>
      </video>
      <AnimatePresence mode="wait">
        {
          feedbackStep === 'cta' && (
            <motion.div className="flex flex-col gap-8 h-full items-center justify-center bg-none"
                        key="cta"
                        variants={stepVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
            >
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full">
                <div className="relative w-full h-full">
                  <TabsList className="absolute top-8 left-1/2 -translate-x-1/2 z-10
                bg-neutral-800/50 backdrop-blur-lg rounded-full px-2 py-6
                ">
                    <TabsTrigger value="home"
                                 className="text-neutral-300 font-tomorrow data-[state=active]:bg-teal-300/70
                                 rounded-full">Home</TabsTrigger>
                    <TabsTrigger value="feedback"
                                 className="text-neutral-300 font-tomorrow data-[state=active]:bg-teal-300/70
                                 rounded-full">Feedback</TabsTrigger>
                    <TabsTrigger value="about"
                                 className="text-neutral-300 font-tomorrow data-[state=active]:bg-teal-300/70
                                 rounded-full">About</TabsTrigger>
                  </TabsList>
                  <div className="flex flex-col gap-8 h-full items-center justify-center pt-24">
                    <TabsContent value="home">
                      <AnimatePresence mode="wait">
                        {activeTab === 'home' && (
                          <motion.div
                            key="home-content"
                            variants={tabContentVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                          >
                            <Home/>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </TabsContent>
                    <TabsContent value="feedback"
                                 className="flex flex-col gap-8 h-full items-center justify-center bg-none">
                      <AnimatePresence mode="wait">
                        {activeTab === 'feedback' && (
                          <motion.div
                            key="feedback-content"
                            variants={tabContentVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="flex flex-col gap-8 items-center"
                          >
                            <div className="flex flex-col items-center">
                              {/*<h1 className="text-[4rem] tracking-tight font-tomorrow font-medium text-shadow-lg">TELL US HOW <span*/}
                              {/*  className="text-teal-300">WE</span> DID.*/}
                              {/*</h1>*/}
                              <FlipWords words={["TELL US HOW WE DID", "RATE YOUR EXPERIENCE"]} className="text-[4rem] tracking-tight capitalize font-tomorrow font-medium text-shadow-lg"/>
                              <p className="text-2xl font-oxanium text-[#BDBDBD]">It only takes a minute. <span className="text-teal-300">Step closer to start.</span>
                              </p>
                            </div>
                            <MotionButton
                              whileTap={{scale: 0.9}}
                              transition={{type: "spring", stiffness: 700, damping: 50}}
                              animate={{
                                boxShadow: ["0px 0px 10px #46ecd5", "0px 0px 20px #46ecd5", "0px 0px 10px #46ecd5"],
                                transition: {duration: 4, repeat: Infinity, repeatType: "mirror"}}}
                              className="bg-teal-300 hover:bg-teal-200 shadow-lg shadow-teal-300/50 text-white font-tomorrow text-shadow-xs text-2xl px-12 py-4 rounded-full"
                              onClick={() => setFeedbackStep('zone-select')}
                            >
                              START NOW
                            </MotionButton>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </TabsContent>
                    <TabsContent value="about">
                      <AnimatePresence mode="wait">
                        {activeTab === 'about' && (
                          <motion.div
                            key="about-content"
                            variants={tabContentVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                          >
                            <About/>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </TabsContent>
                  </div>
                </div>
              </Tabs>
            </motion.div>
          ) ||
          feedbackStep === 'zone-select' && (
            <motion.div
              key="zone-select"
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ZoneSelector
                onBack={() => changeFeedbackStep('cta')}
                onZoneSelect={(zone) => {
                  setSelectedZone(zone);
                  changeFeedbackStep('feedback');
                }}
              />
            </motion.div>
          ) ||
          feedbackStep === 'feedback' && (
            <motion.div
              key="feedback"
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <FeedbackForm selectedZone={selectedZone || ''}
                            onSubmit={() => {
                              setFeedbackStep('cta');
                              setSelectedZone(null);
                            }}
                            onBack={() => {
                              setFeedbackStep('zone-select');
                              setSelectedZone(null);
                            }}/>
            </motion.div>
          )
        }
      </AnimatePresence>

    </div>
  );
};

export default FeedbackRoot;