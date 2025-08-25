import { useState,useEffect } from 'react'
import './App.css'
import Todoform from './components/Todoform'
import Todoitem from './components/Todoitem'
import type { Todo } from './types'
import * as S from'./store' // S.add S.toggle 이런식으로 함수 실행 가능

const KEY = 'todos:v1'

function load():Todo[]{
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as Todo[]):[]; // json 형태의 데이터가 자바스크립트의 형태로 바뀐다 뒤에는 투두에 배열로 가져와 없으면 빈배열
}
  function save(todos:Todo[]){
    localStorage.setItem(KEY,JSON.stringify(todos));
  }
function App() {
  //<Todo[]>는 문법상 <> 사용
  const [todos,setTodos] = useState<Todo[]>(()=>load());// 로드라는 함수의 결과가 Todo배열에 형태로 type을 데이터 형태인 배열로 출력이 되야한다

  console.log(todos);
  useEffect(()=>{
    save(todos)
  },[todos])
  return (
    <>
    <h1>😁Todo List</h1>
    <Todoform onAdd={(title:string,due?:string)=>{setTodos((prev)=>S.add(prev,{title,due}))}}/>
    <hr />
    <ul>
    {todos.map(t=>
    <Todoitem key={t.id} 
      onToggle={()=>setTodos((prev)=>S.toggle(prev,t.id))}
      onDelete={()=>setTodos((prev)=>S.remove(prev,t.id))}
      onEdit={patch=>setTodos((prev)=>S.update(prev,t.id,patch))}
      todo={t}/>
    )}
    </ul>
    </>
  )
}

export default App
