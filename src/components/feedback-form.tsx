import {Button} from "@/components/ui/button.tsx";
import {ArrowLeft} from "lucide-react";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle
} from "@/components/ui/field.tsx";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";

interface Props {
  onBack: () => void;
  selectedZone: string;
}

const ratings = [
  {id: 1, name: 'Disappointed', src: '/emojis/disappointed.png'},
  {id: 2, name: 'Okay', src: '/emojis/okay.png'},
  {id: 3, name: 'Good', src: '/emojis/good.png'},
  {id: 4, name: 'Great', src: '/emojis/great.png'},
  {id: 5, name: 'Excellent', src: '/emojis/excellent.png'},
]

const FeedbackForm = (props: Props) => {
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
        <h1 className="text-4xl font-medium inline-block">Feedback for <span
          className="font-bold">{props.selectedZone}</span></h1>
      </div>
      <div className="flex flex-col gap-8">
        <FieldGroup>
          <FieldSet>
            <FieldLabel htmlFor="user-rating" className="text-2xl font-medium ml-2">
              1. How was your experience? <span className="text-red-500">*</span>
            </FieldLabel>
            <RadioGroup className="flex flex-row justify-between items-center gap-8 w-full">
              {
                ratings.map((rating) => (
                  // <div key={rating.id}
                  //      className="border-2 flex flex-1 border-white/10 rounded-4xl cursor-pointer bg-[#3632304C] backdrop-blur-lg overflow-hidden">
                  //   <div
                  //     className="w-full h-full flex-1 flex flex-col gap-4 items-center bg-gradient-to-br from-[#79758333] to-[#67463533] px-8 py-12">
                  //     <img src={rating.src} alt="zone" width={50} height={50} className="h-[50px] w-[50px]"/>
                  //     <h3 className="font-medium text-lg uppercase">{rating.name}</h3>
                  //   </div>
                  // </div>
                  <FieldLabel htmlFor={`rating-${rating.id}`} key={rating.id}
                              className="border-none rounded-3xl dark:has-data-[state=checked]:rounded-3xl dark:has-data-[state=checked]:bg-primary/0">
                    <Field className="group border-2 flex flex-1 border-white/10 rounded-3xl cursor-pointer bg-[#3632304C]
                    dark:has-data-[state=checked]:bg-[#4237304C] has-data-[state=checked]:border-[#FF7119] backdrop-blur-lg overflow-hidden"
                           style={{padding: 0}}>
                      <FieldContent className="w-full h-full flex-1 flex flex-col gap-4 items-center bg-gradient-to-br from-[#79758333] to-[#67463533]
                      dark:group-has-data-[state=checked]:from-[#AA5A29] dark:group-has-data-[state=checked]:to-[#453023] px-8 py-12 m-0">
                        <img src={rating.src} alt="zone" width={50} height={50} className="h-[50px] w-[50px]"/>
                        <FieldTitle className="font-medium text-lg uppercase">{rating.name}</FieldTitle>
                      </FieldContent>
                      <RadioGroupItem value={rating.name} id={`rating-${rating.id}`} className="hidden"/>
                    </Field>
                  </FieldLabel>
                ))
              }
            </RadioGroup>
          </FieldSet>
        </FieldGroup>
        <Field>
          <FieldLabel htmlFor="text-review" className="text-2xl font-medium ml-2">
            2. Have more to add? <span className="text-red-500">*</span>
          </FieldLabel>
          <Textarea id="text-review" placeholder="Enter your feedback here."
                    className="rounded-2xl border-2 min-h-[150px] max-h-[150px] backend-blur-lg text-2xl
          border-white/10 bg-gradient-to-br from-[#79758333] to-[#67463533]"></Textarea>
        </Field>
        <Button
          onClick={() => console.log('Submitting feedback...')}
          className="border-2 border-[#FF7119] text-2xl font-medium text-white mt-8
          bg-gradient-to-br from-[#EC813E] to-[#C26830]
          hover:from-[#ff9742] hover:to-[#e87c39]">Submit</Button>
      </div>
    </div>
  );
};

export default FeedbackForm;