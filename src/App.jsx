import './App.css'
import Article from '../src/components/Article'

function App() {

  return (
    <div id='center'> 
      <Article name="Zerror" titles={['Husein']}/>
      <br />
      <Article name="Shin" titles={['Ali', 'Hasan']}/>
    </div>
  )
}

export default App
