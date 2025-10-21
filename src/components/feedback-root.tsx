import {useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import ZoneSelector from "@/components/zone-selector.tsx";
import FeedbackForm from "@/components/feedback-form.tsx";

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
            <div className="flex flex-col items-center">
              <h1 className="text-[4rem] tracking-tight">TELL US HOW <span className="text-[#FF7119]">WE</span> DID.</h1>
              <p className="text-2xl text-[#BDBDBD]">It only takes a minute. <span className="text-[#FF7119]">Step closer to start.</span>
              </p>
            </div>
            <Button
              className="bg-[#FF7119] hover:bg-[#ff811b] shadow-lg shadow-[#FF71197F] text-white text-2xl px-8"
              onClick={() => setFeedbackStep('zone-select')}
            >
              START NOW
            </Button>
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
          <FeedbackForm selectedZone={selectedZone || ''} onBack={() => {
            setFeedbackStep('zone-select');
            setSelectedZone(null);
          }}/>
        )
      }

    </div>
  );
};

export default FeedbackRoot;