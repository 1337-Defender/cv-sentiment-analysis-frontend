import {Button} from "@/components/ui/button.tsx";
import {ArrowLeft} from "lucide-react";

const zones = [
  {id: 1, name: 'Experience Zone', src: '/zones/experience.png'},
  {id: 2, name: 'Robotics Zone', src: '/zones/robotics.png'},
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
        <Button
          className="size-12 bg-[#3632304C] rounded-full p-0 border-2 border-white/5
          focus:outline-none focus:ring-0 hover:backdrop-brightness-150 hover:bg-[#3632304C]"
          asChild
          onClick={props.onBack}
        >
          <div
            className="rounded-full flex items-center justify-center size-12 bg-gradient-to-br from-[#79758333] to-[#67463533]">
            <ArrowLeft size={24} className="stroke-white"/>
          </div>
        </Button>
        <h1 className="text-4xl font-medium inline-block">Select Zone</h1>
      </div>
      <div className="flex flex-row justify-between items-center w-full">
        {
          zones.map(zone => (
            <div key={zone.id}
                 className="border-2 border-white/10 rounded-4xl cursor-pointer bg-[#3632304C] backdrop-blur-lg overflow-hidden"
            onClick={() => props.onZoneSelect(zone.name)}>
              <div className="w-full h-full flex-1 flex flex-col gap-4 items-center bg-gradient-to-br from-[#79758333] to-[#67463533] px-8 py-20">
                <img src={zone.src} alt="zone" width={290} height={290} className="h-[299px] w-[299px]"/>
                <h2 className="font-medium text-3xl">{zone.name}</h2>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default ZoneSelector;