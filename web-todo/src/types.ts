export interface Todo{
  id:number;
  title:string;
  done:boolean; // 완료여부
  due?:string; //만기일,옵션
  createdAt:string // 생성일
  updatedAt?:string // 수정일
}
// 새 할일을 생성하려면 필요한것 title, due 나머지는 자동으로 들어가는것

// 생성 // Pick 추출
export type TodoCreate = Pick<Todo,'title' | 'due'>; 
// 수정 // Partial =>선택사항 필수X // 그 안에 Omit 삭제
export type TodoUpdate = Partial<Omit<Todo,'id' | 'createdAt'>>; 
