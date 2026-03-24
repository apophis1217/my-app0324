// function Profile({ name, age, job }) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <p>나이: {age}</p>
//       <p>직업: {job}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <h1>사용자 정보</h1>
//       <Profile name="홍길동" age={20} job="학생" />
//       <Profile name="엄흥도" age={27} job="개발자" />
//       <Profile name="이서연" age={24} job="디자이너" />
//     </div>
//   );
// }

// export default App;

// function Profile(props) {
//   return (
//     <div>
//       <h2>{props.name}</h2>
//       <p>나이: {props.prage}</p>
//       <p>직업: {props.job}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <h1>사용자 정보</h1>
//       <Profile name="김민지" age={20} job="학생" />
//       <Profile name="박준호" age={27} job="개발자" />
//       <Profile name="이서연" age={24} job="디자이너" />
//     </div>
//   );
// }

// export default App;

// -----------------------------------------------------------
//예제 01)
// function Hello(){
//   return <h2>안녕하세요 react</h2>
// }
//export default Hello; 단독일땐 써야하지만 컴포넌트 형태로 쓰일땐 제외

// function App(){
//   return( 
//   <div>
//     <h1>4주차 실습</h1>
//     <hr />
//     <Hello />
//   </div>
//   );
// }
// export default App;

// //예제 02)
// function User({name}){
//   return <h2>안녕하세요 {name}님</h2>;
// }

// function App(){
//  return(
//  <div>
//     <User name = "민지"/>
//     <User name = "철수"/>
//   </div>
//  );
// }
// export default App;

// //예제 03)
// function Product({name, price}){
//   return (
//     <div>
//       <h3>상품: {name}</h3>
//       <h3>가격: {price}</h3>
//     </div>
//   );
// }

// function App(){
//   return(
//     <div>
//       <Product name ="노트북" price = "100만원" />
//       <Product name ="키보드" price = "5만원" />
//     </div>
//   );
// }
// export default App;

// //예제 04)
// function ProfileCard({name, age, job}){
//   return(
//     <div>
//       <h2>이름: {name}</h2>
//       <h2>나이: {age}</h2>
//       <h2>직업: {job}</h2>
//     </div>
//   );
// }

// function App(){
//   return(
//     <div>
//       <ProfileCard name = "김민지" age={20} job = "학생" />
//     </div>
//   );
// }
// export default App;

// //예제 05)
// function Button({text}){
//   return <button>{text}</button>;
// }

// function App(){
//   return(
//     <div>
//       <Button text="로그인" /><br/>
//       <Button text="회원가입" /><br/>
//       <Button text="삭제" />
//     </div>
//   );
// }
// export default App;

// //예제 06)
// function Box({children}){
//   return <div>{children}</div>;
// }

// function App(){
//  return(
//  <Box>
//     <h1>안녕하세요</h1>
//     <h2>안녕하세요!!!!</h2>
//   </Box>
//  );
// }
// export default App;

// //예제 07)
// function FruitsList({fruits}){
//   return(
//     <ul>
//       {fruits.map((fruits,index) => (
//         <li key={index}>{fruits}</li>
//       ))}
//     </ul>
//   );
// }

// function App(){
//   const fruits = ["사과","바나나","포도"];

//   return (
//     <div>
//     <FruitsList fruits={fruits} />
//   </div>
//   );
// }
// export default App;