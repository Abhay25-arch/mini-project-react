import Card from '@mui/material/Card';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";
export default function InfoBox({info}) {
  const INIT_URL="https://images.unsplash.com/photo-1501973801540-537f08ccae7b";
const Hot_URL="https://images.unsplash.com/photo-1493936734716-77ba6da66365?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
const Cold_URL="https://images.unsplash.com/photo-1483536999439-9c9c911cc1a2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
const Rain_URL="https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.webp?a=1&b=1&s=612x612&w=0&k=20&c=AqmeafeXtSEbnuq1mxdDr9nSrXunta3huhlXpLRMnes=";

    return (
        <div className="InfoBox">
            
<div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity>80 ? Rain_URL  :(info.temp>15)? Hot_URL:Cold_URL }
                    
                    title="green iguana"
                />

                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} {
                        info.humidity>80
                         ? < ThunderstormIcon/> 
                         :info.temp>15
                         ? <LocalFireDepartmentIcon/>
                          :<AcUnitIcon/> }
                        
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}component="span">
                        Temperature={info.temp}&deg;C<br></br>
                        Humidity={info.humidity}<br></br>
                        Min Temp={info.tempMin}<br></br>
                        Max Temp={info.tempMax}<br></br>
                        The weather can be described as <i>{info.weather}</i> and  feels like={info.feelslike}&deg;C<br></br>
                        “Delhi is experiencing dusty weather, with reduced visibility and a dry, hazy atmosphere. 
                        Residents are advised to protect their eyes and respiratory system due to high dust particles in the air.”
                    </Typography>
                </CardContent>

                
            </Card>
            </div>
        </div>
    );
}
