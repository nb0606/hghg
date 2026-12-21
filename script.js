import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBwDd45cpQXaMyYOrdPhs4Di4EIO_FVplY",
  authDomain: "https://firebaseapp.com",
  projectId: "hoca-web",
  storageBucket: "hoca-web.firebasestorage.app",
  messagingSenderId: "477859629131",
  appId: "1:477859629131:web:b6f9416e3db50c07e4e5ce"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 모바일 메뉴 버튼 기능
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("active");
  });
}

// 최신 게시글 불러오기
async function loadArticles() {
  const articleList = document.getElementById("articleList");
  if (!articleList) return;

  try {
    const q = query(collection(db, "articles"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    articleList.innerHTML = "";
    snapshot.forEach((doc) => {
      const data = doc.data();
      const card = document.createElement("article");
      card.className = "article-card";
      card.style.cursor = "pointer";
      card.innerHTML = `
        <p class="article-category">${data.category}</p>
        <h3>${data.title}</h3>
        <p>${data.summary}</p>
      `;
      card.addEventListener("click", () => {
        alert(`[${data.category}] ${data.title}\n\n${data.content}\n\n출처: ${data.source || "없음"}`);
      });
      articleList.appendChild(card);
    });
  } catch (error) {
    console.error("게시글 불러오기 실패:", error);
  }
}

loadArticles();
