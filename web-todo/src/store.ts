import type { Todo,TodoCreate,TodoUpdate } from "./types";
//새 할일 추가
export function add(todos:Todo[],input:TodoCreate):Todo[]{//기존의 목록 값, 새값 추가
const now = new Date().toISOString();// 날짜형식이 문자열로 "2025-08-22 12:16:00"

  //const id = todos.length? todos[todos.length - 1].id + 1 : 1
  const id:number = todos.length? Math.max(...todos.map(t=>t.id)) +1 : 1
  const mewTodo:Todo = {id,title:input.title.trim(),done:false,due:input.due,createdAt:now}
  return [...todos,mewTodo];
}
//할일체크 전환 함수
  export function toggle(todos:Todo[],id:number):Todo[]{//기존의 목록 값, 새값 추가
    return todos.map(t=>{return t.id === id ? {...t,done:!t.done,updatedAt:new Date().toISOString()}:t}) // 수정할일 포함 모든 배열 반환
  }

//수정
 export function update(todos:Todo[],id:number,patch:TodoUpdate){
  return todos.map(t=>{return t.id === id ? {...t,...patch,done:!t.done,updatedAt:new Date().toISOString()}:t})
 }
 //삭제
 export function remove(todos:Todo[],id:number):Todo[]{
  return todos.filter(t=>t.id !== id)
 }