
let 탭내용 = {
  '상품상세' : '<img src="../images/상품상세.png" alt="">',
  '상품평' : '<img src="../images/상품평.png" alt="">',
  '상품문의' : '<img src="../images/상품문의.png" alt="">',
  '배송/교환/반품' : '<img src="../images/배송교환반품.png" alt="">',
}

//////////////////////////////////////////////////////////////////////

// 함수밖에 만드는것이므로 페이지 딱 한번 실행
let 상품명 = localStorage.getItem("상품명");
console.log(상품명);
// 페이지 이동 시 저장소에서 상품명 꺼내오기

let 상세페이지내용태그 = document.getElementById('상세페이지내용');
// 기존 삭제
상세페이지내용태그.innerHTML = '';
// 넘어온 상품명 이용해서 이미지 변경
상세페이지내용태그.innerHTML = ` 
<img width="500px"
       src="../images/${상품명}.png"
       alt="데님재킷">
  <div class="details-contant">
      <h3>데님재킷</h3>
      <p>데님재킷입니다</p>
    <input type="number" value="1">
    <select>
      <option value="">S</option>
      <option value="">M</option>
      <option value="">L</option>
      <option value="">XL</option>
    </select>
    <br>
    <button>장바구니 담기</button>
    <button>바로구매</button>
  </div>`;

//////////////////////////////////////////////////////////////////////

function 탭변경(tap메뉴,클릭한버튼){
  // 다른 버튼 클릭 시 엑티브 디자인 모두 제거
  let 모든버튼태그 = document.getElementsByClassName("tab-btn");
  console.log(모든버튼태그);
  for(버튼 of 모든버튼태그){
    버튼.classList.remove('active');
  }
  // 클릭된 태그만 디자인 달기
  클릭한버튼.classList.add('active');
  // div 태그 안 새로운 html 태그 생성
  // 태그 찾기
  let  탭내용보이기태그 = document.getElementById('내용');
  // 내용 제거
  탭내용보이기태그.innerHTML = '';
  탭내용보이기태그.innerHTML = 탭내용[tab메뉴];
}


















