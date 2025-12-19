import {useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import ZoneSelector from "@/components/zone-selector.tsx";
import FeedbackForm from "@/components/feedback-form.tsx";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";

export type FeedbackStep = 'cta' | 'zone-select' | 'feedback';

const FeedbackRoot = () => {
  const [feedbackStep, setFeedbackStep] = useState<FeedbackStep>('cta');
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const changeFeedbackStep = (step: FeedbackStep) => {
    setFeedbackStep(step);
  }

  return (
    <div className="relative flex flex-1 flex-col h-screen overflow-hidden">
      {/* Top orange glow */}
      <div className="absolute top-0 left-1/2 -translate-1/2 rounded-[50%]
      bg-[radial-gradient(ellipse_at_center,_#FF7119CC_0%,_#2F1504CC_69%)] blur-[180px] w-screen h-[388px] -z-10 pointer-events-none"></div>
      {/* Bottom orange glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-[50%]
      bg-[radial-gradient(ellipse_at_center,_#FF7119CC_0%,_#2F1504CC_69%)] blur-[180px] w-screen h-[388px] -z-10 pointer-events-none"></div>
      {
        feedbackStep === 'cta' && (
          <div className="flex flex-col gap-8 h-full items-center justify-center bg-none">
            <Tabs defaultValue="feedback" className="w-full h-full">
              <div className="relative w-full h-full">
                <TabsList className="absolute top-8 left-1/2 -translate-x-1/2 z-10
                bg-neutral-200/20 backdrop-blur-lg
                ">
                  <TabsTrigger value="home" className="text-neutral-300 data-[state=active]:bg-white/20">Home</TabsTrigger>
                  <TabsTrigger value="feedback" className="text-neutral-300 data-[state=active]:bg-white/20">Feedback</TabsTrigger>
                  <TabsTrigger value="about" className="text-neutral-300 data-[state=active]:bg-white/20">About</TabsTrigger>
                </TabsList>
                <div className="flex flex-col gap-8 h-full items-center justify-center pt-24">
                  <TabsContent value="home">
                    <h1>Home</h1>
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
                    <Button
                      className="bg-[#FF7119] hover:bg-[#ff811b] shadow-lg shadow-[#FF71197F] text-white text-2xl px-8"
                      onClick={() => setFeedbackStep('zone-select')}
                    >
                      START NOW
                    </Button>
                  </TabsContent>
                  <TabsContent value="about">
                    <h1>About</h1>
                  </TabsContent>
                </div>
              </div>
            </Tabs>
          </div>
        ) ||
        feedbackStep === 'zone-select' && (
          <ZoneSelector
            onBack={() => changeFeedbackStep('cta')}
            onZoneSelect={(zone) => {
              setSelectedZone(zone);
              changeFeedbackStep('feedback');
            }}
          />
        ) ||
        feedbackStep === 'feedback' && (
          <FeedbackForm selectedZone={selectedZone || ''}
                        onSubmit={() => {
                          setFeedbackStep('cta');
                          setSelectedZone(null);
                        }}
                        onBack={() => {
                          setFeedbackStep('zone-select');
                          setSelectedZone(null);
                        }}/>
        )
      }

    </div>
  );
};

export default FeedbackRoot;