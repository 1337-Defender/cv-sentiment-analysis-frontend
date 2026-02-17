import {useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import ZoneSelector from "@/components/zone-selector.tsx";
import FeedbackForm from "@/components/feedback-form.tsx";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";
import About from "@/components/about.tsx";
import {motion, AnimatePresence} from "motion/react";
import Home from "@/components/home.tsx";

export type FeedbackStep = 'cta' | 'zone-select' | 'feedback';

const MotionButton = motion(Button);

const FeedbackRoot = () => {
  const [feedbackStep, setFeedbackStep] = useState<FeedbackStep>('cta');
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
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

  const optimizedGlowClass = `
    absolute left-1/2 -translate-x-1/2 
    w-screen h-[500px] rounded-full -z-10 pointer-events-none
    bg-[radial-gradient(closest-side,rgba(255,113,25,0.6)_0%,rgba(47,21,4,0.3)_60%,transparent_100%)]
    will-change-[transform,opacity]
  `;

  return (
    <div className="relative flex flex-1 flex-col h-screen overflow-hidden">
      {/* Top orange glow */}
      <motion.img
        src="/glow.png" // <--- Your exported blur image
        alt="glow"
        className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-screen max-w-none -z-10 pointer-events-none select-none"
        variants={glowVariants}
        animate={pulseGlows ? "pulse" : "topStatic"}
        // Forces the browser to treat this as a texture, not a calculation
        style={{willChange: "transform, opacity"}}
      />
      {/* Bottom orange glow */}
      <motion.img
        src="/glow.png" // <--- Your exported blur image
        alt="glow"
        className="absolute bottom-[-50%] left-1/2 -translate-x-1/2 w-screen max-w-none -z-10 pointer-events-none select-none"
        variants={glowVariants}
        animate={pulseGlows ? "pulse" : "bottomStatic"}
        // Forces the browser to treat this as a texture, not a calculation
        style={{willChange: "transform, opacity"}}
      />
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
              <Tabs defaultValue="feedback" className="w-full h-full">
                <div className="relative w-full h-full">
                  <TabsList className="absolute top-8 left-1/2 -translate-x-1/2 z-10
                bg-neutral-200/20 backdrop-blur-lg
                ">
                    <TabsTrigger value="home"
                                 className="text-neutral-300 data-[state=active]:bg-white/20">Home</TabsTrigger>
                    <TabsTrigger value="feedback"
                                 className="text-neutral-300 data-[state=active]:bg-white/20">Feedback</TabsTrigger>
                    <TabsTrigger value="about"
                                 className="text-neutral-300 data-[state=active]:bg-white/20">About</TabsTrigger>
                  </TabsList>
                  <div className="flex flex-col gap-8 h-full items-center justify-center pt-24">
                    <TabsContent value="home">
                      <Home/>
                    </TabsContent>
                    <TabsContent value="feedback"
                                 className="flex flex-col gap-8 h-full items-center justify-center bg-none">
                      <div className="flex flex-col items-center">
                        <h1 className="text-[4rem] tracking-tight">TELL US HOW <span
                          className="text-[#FF7119]">WE</span> DID.
                        </h1>
                        <p className="text-2xl text-[#BDBDBD]">It only takes a minute. <span className="text-[#FF7119]">Step closer to start.</span>
                        </p>
                      </div>
                      <MotionButton
                        whileTap={{scale: 0.75}}
                        transition={{type: "spring", stiffness: 700, damping: 50}}
                        className="bg-[#FF7119] hover:bg-[#ff811b] shadow-lg shadow-[#FF71197F] text-white text-2xl px-8"
                        onClick={() => setFeedbackStep('zone-select')}
                      >
                        START NOW
                      </MotionButton>
                    </TabsContent>
                    <TabsContent value="about">
                      <About/>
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