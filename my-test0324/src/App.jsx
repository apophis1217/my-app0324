// function Book(props){
//   return (
//     <div>
//       <h2>이 책의 제목은 {props.title} 입니다.</h2>
//       <p>이 책의 저자는 {props.author} 입니다.</p>
//       <p>이 책의 가격은 {props.price} 입니다.</p>
      
//     </div>
//   );
// }

// function App(){
//   return(
//     <div>
//       <hr />
//       <ul>
//       <Book title ="파이썬" author ="홍길동" price ={30000} />
//       <Book title ="JSX" author ="최모씨" price ={18000} />
//       <Book title ="DB" author ="김둘리" price ={25000} />
//       </ul>
//       <hr/>
//     </div>
//   );
// }
// export default App;

// function BirthCard({name, message}){
//   return(
//     <div>
//       <h2>{name}님께</h2>
//       <p>{message}</p>
//     </div>
//   );
// }

// function App(){
//   return(
//   <div>
//     <BirthCard name ="이모자" message="어 그려 새일 축하혀" />
//     <BirthCard name ="최무자" message="생일축하드립니다." />
//   </div>
//   );
// }
// export default App;

// function Button({text, color}){
//   return (
//   <button style={{background : color, color:"white"}}>
//     {text}
//     </button>
//     );
// }

// function App(){
//   return(
//     <div>
//       <Button text ="로그인" color="blue" /><br/>
//       <Button text ="로그인" color="red" /><br/>
//       <Button text ="로그인" color="green" />
//     </div>
//   );
// }
// export default App;

function VideoCard({title, channel, views}){
  return (
    <div>
      <h3>{title}</h3>
      <p>{channel}</p>
      <p>조회수: {views}</p>
    </div>
  );
}

function VideoList({videos}){
  return (
    <div>
    {videos.map((video,index) =>
      <VideoCard
      key={index}
      title={video.title}
      channel={video.channel}
      views={video.views}
    />
  )}
  </div>
  );
}

function App(){
  const videos =[
    {
      title: "리액트 기초 강의",
      channel: "코딩채널",
      views: "25만"
    },
    {
      title: "리액트 기초 강의",
      channel: "코딩채널",
      views: "25만"
    },
  {
      title: "리액트 기초 강의",
      channel: "코딩채널",
      views: "25만"
  }
  ]

  return(
    <div>
      <h1>추천영상</h1>
      <VideoList videos={videos} />
    </div>
  );
}
export default App;