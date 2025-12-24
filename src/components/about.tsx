export default function About() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-5xl h-full">
      <div className="p-4 rounded-lg bg-[#FF7119]/20 border border-[#FF7119]/70 flex flex-col w-full gap-2">
        <h3 className="font-semibold tracking-tight text-2xl">Problem Statement</h3>
        <p className="italic">"To effectively collect and interpret customer feedback in physical environments. Specifically, to solve the difficulty of manually processing unstructured feedback data by automating sentiment classification to provide actionable insights for administrators"</p>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold tracking-tight text-2xl">Tools used</h3>
        <ul className="list-disc pl-4">
          <li>React.Js</li>
          <li>Firebase</li>
          <li>Tailwind CSS</li>
          <li>Tanstack Router</li>
          <li>FastAPI</li>
          <li>RoBERTa</li>
        </ul>
      </div>
    </div>
  );
}