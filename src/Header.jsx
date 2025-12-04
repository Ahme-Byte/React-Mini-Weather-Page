import "./header.css"
import Search from './Search'
export default function Header({setWeatherData}){
    return(
    <header className="header">
        <Search setWeatherData={setWeatherData}/>
    </header>
    )
}