

import './App.css'
import Card from "./components/Card"

function App() {
 

  return (
    <>
    <div className='container'>
    <h1>Siva</h1>
    <div className='cards'>
      <Card image ="https://www.cybher.org/wp-content/uploads/2023/09/web-developer.jpg" title="Web devolopment" description="Fullstack devoloper"/>
       <Card image ="https://images.ctfassets.net/3s5io6mnxfqz/p0iMWAqWk2KIqF5HOwpoq/3bf7bd1d1781041ceb1d202ed0358fab/AdobeStock_272072948.jpeg?w=1920" title="Reading" description="Reading is the process of looking at written symbols (letters, words, sentences) and understanding their meaning. It’s one of the most important skills humans develop, because it connects us to knowledge, stories, culture, and communication"/>
        <Card image ="https://www.shutterstock.com/image-photo/full-length-shot-ballerina-dancing-600nw-2401028827.jpg" title="Dancer" description="Dancing is the art of moving your body rhythmically—usually to music—as a way of expressing feelings, telling stories, celebrating, or just having fun"/>
    </div>
     </div>
    </>
  )
}

export default App;
