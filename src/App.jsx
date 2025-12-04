import './App.css'
import {useState} from 'react'
import Header from './Header'
import Content from './Content'
import Footer from './Footer'
function App() {
  const [weatherData,setWeatherData]=useState({});
  return (
    <div className='app'>
      <Header setWeatherData={setWeatherData}/>
      <Content weatherData={weatherData}/>
      <Footer/>
    </div>
  )
}

export default App
