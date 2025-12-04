  import "./Content.css"; 
  import Data from './Data'
  export default function Content({weatherData}){
    return(
        <div className='content'>
        <Data weatherData={weatherData}/>
        </div>
    )
}