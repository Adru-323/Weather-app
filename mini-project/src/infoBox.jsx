import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./infoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}) {

    const HOT_URL ="https://plus.unsplash.com/premium_photo-1733306531071-087c077e1502?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://plus.unsplash.com/premium_photo-1671490807744-132acfe1eab4?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://plus.unsplash.com/premium_photo-1664303017917-71ebeb42343d?q=80&w=1546&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";




    return (
        <div className="InfoBox">
            <div className='card-container'>
               <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image ={info.humidity>80 ? RAIN_URL :info.temp>20 ?HOT_URL:COLD_URL }
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} { info.humidity>80 ? <ThunderstormIcon/> :info.temp>20 ?<SunnyIcon/>:<AcUnitIcon/>}
        </Typography>
        <Typography variant="body2"  component={"span"} sx={{ color: 'text.secondary'} }>
          <div> Tempature = {info.temp}&deg;C</div>
          <div> Humidity = {info.humidity}</div>
          <p>Min Temp = {info.tempMin}&deg;C</p>
          <p>Max Temp = {info.tempMax}&deg;C</p>
          <p>The weather can be described as {info.weather} and feels like  = {info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>

    </Card>
    </div>
  </div>
    )
}
