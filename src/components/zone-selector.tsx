import {motion} from "motion/react";
import {Button} from "@/components/ui/button.tsx";
import {ArrowLeft} from "lucide-react";

const MotionButton = motion(Button);

const zones = [
  {id: 1, name: 'Experience Zone', src: '/zones/experience.png'},
  {id: 2, name: 'Idea Zone', src: '/zones/idea.png'},
  {id: 3, name: 'Developer Zone', src: '/zones/developer.png'},
  {id: 4, name: 'Learning Zone', src: '/zones/learning.png'},
];

interface Props {
  onBack: () => void;
  onZoneSelect: (zone: string) => void;
}

const ZoneSelector = (props: Props) => {
  return (
    <div className="flex flex-1 flex-col h-full w-full p-20 gap-20">
      <div className="flex flex-row gap-8 items-center">
        <MotionButton
          className="size-12 bg-[#3563674C] rounded-full p-0 border-2 border-white/5
          focus:outline-none focus:ring-0 hover:backdrop-brightness-150 hover:bg-[#3563674C]"
          asChild
          onClick={props.onBack}
          whileTap={{scale: 0.75}}
          transition={{type: "spring", stiffness: 700, damping: 50}}
        >
          <div
            className="rounded-full flex items-center justify-center size-12 bg-gradient-to-br from-[#79758333] to-[#35636733] backdrop-blur-sm">
            <ArrowLeft size={24} className="stroke-white"/>
          </div>
        </MotionButton>
        <h1 className="text-4xl font-medium inline-block">Select Zone</h1>
      </div>
      <div className="grid grid-cols-4 gap-4 lg:gap-6 xl:gap-8 w-full">
        {
          zones.map(zone => (
            <motion.div key={zone.id}
                        className="border-2 border-white/10 rounded-4xl cursor-pointer bg-[#3563674C] backdrop-blur-lg overflow-hidden"
                        onClick={() => props.onZoneSelect(zone.name)}
                        whileTap={{scale: 0.9}}
                        transition={{type: "spring", stiffness: 450, damping: 30}}>
              <div
                className="w-full h-full flex-1 flex flex-col gap-4 items-center bg-gradient-to-br from-[#79758333] to-[#35636733]
                px-4 lg:px-6 xl:px-8 py-6 lg:py-12 xl:py-20">
                <img src={zone.src} alt="zone" width={290} height={290} className="w-full aspect-square object-contain"/>
                <h2 className="font-medium text-2xl">{zone.name}</h2>
              </div>
            </motion.div>
          ))
        }
      </div>
    </div>
  );
};

export default ZoneSelector;