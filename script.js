
// 메뉴 버튼과 메뉴 영역을 가져오기
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

// 메뉴 버튼을 클릭했을 때 실행
menuButton.addEventListener("click", function() {

  // 메뉴가 열려 있으면 닫고, 닫혀 있으면 열기
  navigation.classList.toggle("active");

});
