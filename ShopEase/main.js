
function 상세페이지이동(상품명){
  console.log("상세페이지 이동 함수 실행됨!");
  // main 에서 detail로 파일 전달 시 함수명 사용불가
  // 주고받는 공간을 따로 사용
  // 페이지들끼리 새로고침 시 내용 사라짐
  // 사이트에 새로고침 해도 데이터가 남아있는 공간 제공
  // 자바가 기본적으로 제공
  // 저장하기 setItem(key,value)
  localStorage.setItem("상품명",상품명);
  // 상품페이지이동
  location.href='details.html';
}