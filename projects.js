// Project content, verified destinations, and local demo asset paths.
// demoVideo is an optional local MP4/WebM path. walkthrough contains authentic
// screenshots and explanatory captions. It is not represented as a recording.
window.PROJECTS = [
 { id:'doombuddy', name:'DoomBuddy', category:'Computer vision / browser extension', filters:['aiml','extensions'], status:'Extension · v1.5.1', release:true,
   repo:'https://github.com/codepool1437/DoomBuddy', live:'https://doombuddy.vercel.app/', liveLabel:'Practice demo', releaseUrl:'https://github.com/codepool1437/DoomBuddy/releases/tag/v1.5.1', preview:'assets/previews/doombuddy.webp', previewLabel:'Extension preview',
   stack:['JavaScript','MediaPipe','Manifest V3','WebAssembly'],
   summary:'Control Instagram Reels with six hand gestures. Hold up two fingers to open comments, three to scroll and four to close.',
   highlights:['Six hands-free controls','On-device hand tracking','Draggable camera overlay'],
   challenge:'How do you switch gestures without lowering your hand or triggering the same action twice?',
   design:'MediaPipe tracks hand landmarks on the device. A timer confirms each pose before the extension acts. Changing the pose resets the timer. Holding it fires once, except when scrolling comments.',
   architecture:['Camera / hand landmarks','Gesture classifier','Hold & re-arm logic','Reels interaction'],
   outcome:'I added a thumb-only shortcut for likes, adjustable hold times and a draggable camera preview. Camera tracking pauses outside active Reels.',
   caveat:'Try the simulated feed in your browser or install the extension from GitHub to use it on Instagram.',
   demoVideo:'assets/demos/doombuddy.mp4', videoKind:'recording', videoDuration:'0:17', walkthrough:[
     {image:'assets/previews/doombuddy.webp', title:'Six hands-free controls', caption:'Choose a gesture or use the optional camera in the practice demo.'},
     {image:'assets/previews/doom-comments.webp', title:'Navigate and interact', caption:'Move between reels, open and scroll comments, or toggle a like.'},
     {image:'assets/previews/doom-setup.webp', title:'Adjust your controls', caption:'Set the hold duration and choose whether the camera and status overlay are visible.'}
   ] },
 { id:'pathfinder', name:'PathFinder AI', category:'Generative AI / full stack', filters:['fullstack','aiml','rag'], status:'Live application', release:true,
   repo:'https://github.com/codepool1437/PathFinder-AI', live:'https://pathfinder-ai-jaydip.vercel.app/', liveLabel:'Open app', preview:'assets/previews/pathfinder.webp', previewLabel:'Application preview',
   stack:['React','TypeScript','FastAPI','LangGraph','Pinecone','Upstash','RAG'],
   summary:'A personalized career planner that turns a résumé, existing skills and a target role into a structured learning roadmap.',
   highlights:['Multi-agent roadmap','Multi-provider AI failover','Résumé parsing & advisor'],
   challenge:'Career guidance must account for a user’s actual skills and keep core features available when a model provider hits a limit.',
   design:'FastAPI extracts résumé details for review. LangGraph coordinates planning and skill analysis. Pinecone adds retrieval context and Upstash stores optional chat history.',
   architecture:['Résumé / profile','LangGraph workflow','Retrieval + provider fallback','Roadmap / AI advisor'],
   outcome:'I extended a team project with résumé import, progress tracking and a streaming advisor. If one provider becomes unavailable, supported requests can switch between Groq, Gemini and OpenRouter.',
   caveat:'The backend may take a moment to start. Demo mode keeps sample plans available when AI services are offline.',
   demoVideo:'assets/demos/PathFinderDemo.mp4', videoKind:'recording', videoDuration:'2:16', walkthrough:[
     {image:'assets/previews/pathfinder.webp', title:'Career workspace', caption:'Explore a sample plan and monitor skills, progress and milestones.'},
     {image:'assets/previews/path-roadmap.webp', title:'Your learning roadmap', caption:'A visual path breaks a career goal into actionable milestones and tasks.'},
     {image:'assets/previews/path-skills.webp', title:'Understand your skill gaps', caption:'Review existing abilities and the skills needed for a target role.'}
   ] },
 { id:'framelab', name:'FrameLab', category:'Networking / systems tooling', filters:['networking'], status:'Live application', release:true,
   repo:'https://github.com/codepool1437/wifi-frame-analyzer', live:'https://framelab-jaydip.vercel.app/', liveLabel:'Open analyzer', preview:'assets/previews/framelab.webp', previewLabel:'Analyzer preview',
   stack:['Python','Scapy','JavaScript','802.11','pytest'],
   summary:'Inspect Wi-Fi captures, trace handshake failures and connect automated checks to the packet-level evidence.',
   highlights:['PCAP / PCAPNG import','Eight automated protocol checks','Browser-side parsing'],
   challenge:'A missing handshake message, an out-of-order frame and a repeated packet can look similar without the context of the full sequence.',
   design:'A Python/Scapy CLI provides the reference analyzer, while an independent JavaScript decoder in a browser worker processes captures locally. Evidence filters, key flags and packet numbers link checks back to the underlying frames.',
   architecture:['Capture file','Frame decoder','Protocol checks','Evidence & export'],
   outcome:'Explore synthetic clean, missing-handshake and out-of-order captures, or import a supported capture locally. The dashboard links findings to packet-level evidence and supports report exports.',
   caveat:'Sample captures are synthetic. A passing check alone does not prove a network is healthy. Use the CLI for larger captures.',
   demoVideo:'assets/demos/FrameLab.mp4', videoKind:'recording', videoDuration:'1:01', walkthrough:[
     {image:'assets/previews/framelab.webp', title:'Inspect a capture', caption:'Use the built-in examples or import a PCAP/PCAPNG file on your device.'},
     {image:'assets/previews/frame-check.webp', title:'Locate the failing check', caption:'Filter the packet table to the frames involved in a handshake anomaly.'},
     {image:'assets/previews/frame-details.webp', title:'Read the evidence', caption:'Inspect the packet fields and key information before exporting analysis.'}
   ] },
 { id:'yieldshare', name:'YieldShare', category:'Full-stack engineering', filters:['fullstack'], status:'Live application', release:true,
   repo:'https://github.com/codepool1437/YieldShare', live:'https://yield-share.vercel.app/demo', liveLabel:'Try guest demo', preview:'assets/previews/yieldshare.webp', previewLabel:'Marketplace preview',
   stack:['React','TypeScript','Express','MongoDB','JWT'],
   summary:'Farmers can borrow equipment for a day by offering produce in exchange. Owners review offers and confirm a booking.',
   highlights:['No-login interactive demo','Search, save & compare','Transactional booking logic'],
   challenge:'Two farmers may request the same tractor for the same date. Only one offer should become a confirmed booking.',
   design:'The Express API checks ownership and offer status. A MongoDB transaction keeps the reservation and offer updates together so they succeed or fail as a unit.',
   architecture:['React marketplace','Express REST API','Validation / booking rules','MongoDB'],
   outcome:'I built the listing, comparison and booking flows. Visitors can try the exchange process with sample data without signing in.',
   caveat:'The guest demo is isolated from real bookings. Payments and deliveries happen offline.',
   demoVideo:'assets/demos/YieldShareDemo.mp4', videoKind:'recording', videoDuration:'1:14', walkthrough:[
     {image:'assets/previews/yieldshare.webp', title:'Explore equipment', caption:'Browse the sample marketplace by equipment category and location.'},
     {image:'assets/previews/yield-details.webp', title:'Check availability', caption:'Inspect equipment details before choosing a date and proposing an exchange.'},
     {image:'assets/previews/yield-exchanges.webp', title:'Manage exchange requests', caption:'Track requests and their status in the workspace.'}
   ] },
 { id:'suspicious-detection', name:'Suspicious Detection', category:'Computer vision / experimental', filters:['aiml'], status:'Work in progress', release:false,
   repo:'https://github.com/codepool1437/suspicious-activity-detection', live:'https://suspicious-activity-detection.streamlit.app/', liveLabel:'Open research app', preview:'assets/previews/suspicious-detection.png', previewLabel:'Research workspace',
   stack:['Python','Streamlit','YOLO','OpenCV','BoT-SORT','Pose estimation'],
   summary:'A video analysis prototype that tracks people and explores bag detection, raised hoods and possible phone-pocketing movements.',
   highlights:['Multi-object tracking IDs','Four independent modules','Annotated video review'],
   challenge:'Keeping the same tracking ID when someone walks behind an obstacle is difficult. Lighting and camera angles also affect detection.',
   design:'BoT-SORT links YOLO detections across frames. I use pretrained classes for bags, wrist and hip positions for phone-pocketing cues, and a custom model for hoodies.',
   architecture:['Uploaded video','YOLO / pose models','Tracking & heuristics','Annotated output'],
   outcome:'The demo combines a tracking run with saved outputs from the other modules. I plan to expand the training data and test performance under different lighting conditions.',
   caveat:'Tracking IDs can change after occlusion. Clothing, bags and movement alone cannot establish intent.',
   demoVideo:'assets/demos/suspicious-activity-detection.mp4', videoKind:'recording', videoDuration:'2:23', walkthrough:[
     {image:'assets/previews/suspicious-detection.png',title:'Research workspace',caption:'Select a module, upload authorized footage or review a saved processed output. The four modules are experimental.'}
   ]
 }
];
