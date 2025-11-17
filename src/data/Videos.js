// 10 base study videos repeated 5 times => 50 videos
const baseVideos = [
  { id: "1", title: "How to Study Effectively for Exams", thumbnail: "https://picsum.photos/300/200?random=11", description: "Top strategies to improve your study efficiency.", src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
  { id: "2", title: "Study Motivation – 1 Hour Focus Music", thumbnail: "https://picsum.photos/300/200?random=12", description: "Stay calm and focused while studying.", src: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4" },
  { id: "3", title: "How Toppers Make Notes", thumbnail: "https://picsum.photos/300/200?random=13", description: "Learn the smart note-making technique.", src: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4" },
  { id: "4", title: "Pomodoro Study With Me – 2 Hours", thumbnail: "https://picsum.photos/300/200?random=14", description: "Silent study with 25/5 Pomodoro.", src: "https://samplelib.com/lib/preview/mp4/sample-20s.mp4" },
  { id: "5", title: "How to Improve Concentration", thumbnail: "https://picsum.photos/300/200?random=15", description: "Simple daily habits to boost concentration.", src: "https://samplelib.com/lib/preview/mp4/sample-30s.mp4" },
  { id: "6", title: "Maths Tricks for Fast Calculations", thumbnail: "https://picsum.photos/300/200?random=16", description: "Vedic maths made simple.", src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4" },
  { id: "7", title: "Physics Explained – Full Chapter", thumbnail: "https://picsum.photos/300/200?random=17", description: "Clear concepts for board preparation.", src: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4" },
  { id: "8", title: "Study Routine for Toppers", thumbnail: "https://picsum.photos/300/200?random=18", description: "Daily timetable of toppers.", src: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4" },
  { id: "9", title: "Biology Full Chapter Revision", thumbnail: "https://picsum.photos/300/200?random=19", description: "Quick revision with diagrams.", src: "https://samplelib.com/lib/preview/mp4/sample-20s.mp4" },
  { id: "10", title: "Focus Music – Alpha Waves", thumbnail: "https://picsum.photos/300/200?random=20", description: "Boost concentration instantly.", src: "https://samplelib.com/lib/preview/mp4/sample-30s.mp4" }
];

const videos = [];
for (let i = 0; i < 5; i++) {
  baseVideos.forEach((v) => {
    videos.push({ ...v, id: v.id + "_" + i });
  });
}

export default videos;
