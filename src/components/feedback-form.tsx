import {Button} from "@/components/ui/button.tsx";
import {motion} from "motion/react";
import {ArrowLeft, LoaderCircle} from "lucide-react";
import {
  Field,
  FieldContent, FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle
} from "@/components/ui/field.tsx";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import * as z from "zod"
import {useForm} from "@tanstack/react-form";
import {toast} from "sonner";
import {db} from "@/helpers/firebaseConfig.ts";
import {collection, addDoc, serverTimestamp} from "firebase/firestore";

const MotionButton = motion(Button);
const MotionFieldLabel = motion(FieldLabel);

interface Props {
  onBack: () => void;
  onSubmit: () => void;
  selectedZone: string;
}

const ratings = [
  {id: 1, name: 'Disappointed', src: '/emojis/disappointed.png', value: 1},
  {id: 2, name: 'Okay', src: '/emojis/okay.png', value: 2},
  {id: 3, name: 'Good', src: '/emojis/good.png', value: 3},
  {id: 4, name: 'Great', src: '/emojis/great.png', value: 4},
  {id: 5, name: 'Excellent', src: '/emojis/excellent.png', value: 5},
]

const formSchema = z.object({
  rating: z.string().min(1, 'Please select a rating'),
  textReview: z.string()
    .min(1, 'Please enter your feedback')
    .max(250, 'Feedback must be less than 250 characters'),
});

const FeedbackForm = (props: Props) => {
  const form = useForm({
    defaultValues: {
      rating: '',
      textReview: '',
    },
    validators: {
      onSubmit: formSchema
    },
    onSubmit: async ({value}) => {
      // console.log(value);
      // try {
      //   const response = await fetch('http://localhost:8001/analyze', {
      //     method: 'POST',
      //     headers: {
      //       'Content-Type': 'application/json'
      //     },
      //     body: JSON.stringify({
      //       text: value.textReview,
      //       metadata: {}
      //     })
      //   });
      //
      //   if (!response.ok) {
      //     throw new Error('Failed to submit form');
      //   }
      //   const data = await response.json();
      //   console.log('Form submitted successfully:', data);
      //
      //   toast.success('Form submitted successfully');
      //   props.onSubmit();
      // } catch (error) {
      //   console.error('Error submitting form:', error);
      //   toast.error('Failed to submit form. Please try again.');
      // }
      try {
        await addDoc(collection(db, "reviews"), {
          text: value.textReview,
          rating: value.rating,
          analysis_status: "pending",
          timestamp: serverTimestamp(),
        });
        toast.success("Form submitted successfully");
        props.onSubmit();
      } catch (e) {
        console.error("Error adding document: ", e);
        toast.error("Failed to submit form. Please try again.");
      }
    },
  });

  // @ts-ignore
  return (
    <div className="flex flex-1 flex-col h-dvh w-full p-6 lg:p-8 xl:p-12 gap-4 lg:gap-6 xl:gap-10">
      <div className="flex flex-row gap-4 lg:gap-6 items-center shrink-0">
        <MotionButton
          className="size-10 lg:size-12 bg-[#3632304C] rounded-full p-0 border-2 border-white/5
          focus:outline-none focus:ring-0 hover:backdrop-brightness-150 hover:bg-[#3632304C]"
          asChild
          onClick={props.onBack}
          whileTap={{scale: 0.75}}
          transition={{type: "spring", stiffness: 700, damping: 50}}
        >
          <div
            className="rounded-full flex items-center justify-center size-10 lg:size-12 bg-gradient-to-br from-[#79758333] to-[#67463533]">
            <ArrowLeft size={24} className="stroke-white"/>
          </div>
        </MotionButton>
        <h1 className="text-xl lg:text-2xl xl:text-3xl font-medium inline-block">Feedback for <span
          className="font-bold">{props.selectedZone}</span></h1>
      </div>
      <form
        id="feedback-form"
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
        className="flex-1 flex flex-col justify-between min-h-0"
      >
        <div className="flex flex-col gap-3 lg:gap-4 xl:gap-6">
          <form.Field name="rating"
                      children={(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <FieldGroup>
                            <FieldSet>
                              <FieldLabel htmlFor="rating" className="text-lg lg:text-xl xl:text-2xl font-medium ml-2">
                                1. How was your experience? <span className="text-red-500">*</span>
                              </FieldLabel>
                              <RadioGroup
                                name={field.name}
                                value={field.state.value}
                                onValueChange={field.handleChange}
                                className="flex flex-row justify-between items-center gap-2 lg:gap-4 xl:gap-6 w-full"
                              >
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
                                    <MotionFieldLabel htmlFor={`rating-${rating.id}`} key={rating.id}
                                                      whileTap={{scale: 0.97}}
                                                      transition={{type: "spring", stiffness: 500, damping: 35}}
                                                      className="border-none rounded-3xl dark:has-data-[state=checked]:rounded-3xl dark:has-data-[state=checked]:bg-primary/0">
                                      <Field
                                        data-invalid={isInvalid}
                                        className="group border-2 flex flex-1 border-white/10 rounded-3xl cursor-pointer bg-[#3632304C]
                    dark:has-data-[state=checked]:bg-[#4237304C] has-data-[state=checked]:border-[#FF7119] backdrop-blur-lg overflow-hidden transition-colors duration-200"
                                        style={{padding: 0}}>
                                        <FieldContent className="w-full h-full flex-1 flex flex-col gap-2 lg:gap-3 xl:gap-4 items-center bg-gradient-to-br from-[#79758333] to-[#67463533]
                      dark:group-has-data-[state=checked]:from-[#AA5A29] dark:group-has-data-[state=checked]:to-[#453023] px-3 lg:px-5 xl:px-8 py-4 lg:py-6 xl:py-10 m-0 transition-colors duration-200">
                                          <img src={rating.src} alt="zone" className="h-[32px] w-[32px] lg:h-[40px] lg:w-[40px] xl:h-[50px] xl:w-[50px]"/>
                                          <FieldTitle
                                            className="font-medium text-sm lg:text-lg uppercase">{rating.name}</FieldTitle>
                                        </FieldContent>
                                        <RadioGroupItem value={rating.name} id={`rating-${rating.id}`}
                                                        aria-invalid={isInvalid}
                                                        className="hidden"/>
                                      </Field>
                                    </MotionFieldLabel>
                                  ))
                                }
                              </RadioGroup>
                            </FieldSet>
                          </FieldGroup>
                        )
                      }}/>
          <form.Field
            name="textReview"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="text-review" className="text-2xl font-medium ml-2">
                    2. Have more to add? <span className="text-red-500">*</span>
                  </FieldLabel>
                  <Textarea id="text-review" placeholder="Enter your feedback here."
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            aria-invalid={isInvalid}
                            className="rounded-2xl border-2 min-h-[100px] lg:min-h-[150px] max-h-[100px] lg:max-h-[150px] backend-blur-lg text-2xl
                          border-white/10 bg-gradient-to-br from-[#79758333] to-[#67463533] focus-visible:ring-0 focus-visible:ring-offset-0">
                  </Textarea>
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors}/>
                  )}
                </Field>
              );
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <MotionButton
                type="submit"
                disabled={!canSubmit || isSubmitting}
                whileTap={{scale: 0.97}}
                transition={{type: "spring", stiffness: 500, damping: 35}}
                onClick={() => console.log('Submitting feedback...')}
                className="border-2 border-[#FF7119] text-2xl font-medium text-white mt-8
      bg-gradient-to-br from-[#EC813E] to-[#C26830]
      hover:from-[#ff9742] hover:to-[#e87c39]"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-3">
          <LoaderCircle className="size-5 animate-spin"/>
          Submitting…
        </span>
                ) : (
                  "Submit"
                )}
              </MotionButton>
            )}
          />
          {/*<MotionButton*/}
          {/*  type="submit"*/}
          {/*  disabled={form.state.isSubmitting}*/}
          {/*  whileTap={{scale: 0.97}}*/}
          {/*  transition={{type: "spring", stiffness: 500, damping: 35}}*/}
          {/*  onClick={() => console.log('Submitting feedback...')}*/}
          {/*  className="border-2 border-[#FF7119] text-2xl font-medium text-white mt-8*/}
          {/*bg-gradient-to-br from-[#EC813E] to-[#C26830]*/}
          {/*hover:from-[#ff9742] hover:to-[#e87c39]">{form.state.isSubmitting ? (*/}
          {/*  <span className="flex items-center gap-3">*/}
          {/*    <LoaderCircle className="size-5 animate-spin"/>*/}
          {/*    Submitting…*/}
          {/*  </span>*/}
          {/*) : "Submit"}</MotionButton>*/}
        </div>
      </form>
    </div>
  );
};

export default FeedbackForm;