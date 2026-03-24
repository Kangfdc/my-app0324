function Product({ name, age, job }) {
  return (
    <div>
      <h3>이름: {name}</h3>
      <h3>나이: {age}</h3>
      <h3>직업: {job}</h3>
    </div>
  );
}

function FruitList({ fruits }) {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

function Button({ text }) {
  return <button>{text}</button>;
}

function Box({ children }) {
  return <div>{children}</div>;
}

function App() {
  const fruits = ["사과", "바나나", "포도"];

  return (
    <>
      <h2>실습</h2>

      <Product name="강은구" age="24" job="학생" />

      <Button text="로그인" />
      <Button text="회원가입" />
      <Button text="삭제" />

      <FruitList fruits={fruits} />

      <Box>
        <p>Moka.</p>
      </Box>
    </>
  );
}

export default App;