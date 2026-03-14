export default function About() {
  const tools = [
    { name: "React.Js", logo: "/tool-logos/react.webp" },
    { name: "Firebase", logo: "/tool-logos/firebase.png" },
    { name: "Tailwind CSS", logo: "/tool-logos/tailwind.png" },
    { name: "Tanstack Router", logo: "/tool-logos/tanstack.png" },
    { name: "FastAPI", logo: "/tool-logos/fastapi.webp" },
    { name: "RoBERTa "},
  ]

  return (
    <div className="flex flex-col gap-8 w-full max-w-5xl h-full">
      <div className="p-4 rounded-xl bg-teal-300/20 border border-teal-300/70 flex flex-col w-full gap-2 backdrop-blur-lg">
        <h3 className="font-semibold tracking-tight text-2xl">Problem Statement</h3>
        <p className="italic">"To effectively collect and interpret customer feedback in physical environments. Specifically, to solve the difficulty of manually processing unstructured feedback data by automating sentiment classification to provide actionable insights for administrators"</p>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold tracking-tight text-2xl">Tools used</h3>
        {/*<ul className="list-disc pl-4">*/}
        {/*  <li>React.Js</li>*/}
        {/*  <li>Firebase</li>*/}
        {/*  <li>Tailwind CSS</li>*/}
        {/*  <li>Tanstack Router</li>*/}
        {/*  <li>FastAPI</li>*/}
        {/*  <li>RoBERTa</li>*/}
        {/*</ul>*/}
        <div className="flex flex-row flex-wrap gap-4">
          {
            tools.map(tool => (
              <div key={tool.name} className="flex flex-row items-center gap-2">
                <div className="flex flex-row gap-2 bg-neutral-800/50 backdrop-blur-lg border border-teal-300/20 px-4 py-1 items-center rounded-full">{tool.logo ?
                    <img src={tool.logo} alt={`${tool.name} logo`} width={32} height={32} className="object-contain size-[32px]"/> : <div className="h-[32px] w-0"/>
                }
                  <span className="text-white font-semibold">{tool.name}</span></div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}