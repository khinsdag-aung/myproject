// URLから名前を取得
const urlParams = new URLSearchParams(window.location.search);
const userName = urlParams.get('name') || 'ゲスト';

// ランダムメッセージ
const messages = [
  `ありがとうございます、${userName}さん！`,
  `${userName}さん、送信完了！`,
  `メッセージありがとう、${userName}さん！`
];
const randomMessage = messages[Math.floor(Math.random() * messages.length)];

// メッセージ表示
document.getElementById('thankTitle').textContent = randomMessage;

// 星を生成
const numStars = 50;
for(let i=0;i<numStars;i++){
  const star=document.createElement('div');
  star.classList.add('star');
  star.style.top = Math.random()*100+'vh';
  star.style.left = Math.random()*100+'vw';
  star.style.width = star.style.height = Math.random()*3+1+'px';
  document.body.appendChild(star);
}

// 流れ星生成
function createShootingStar(){
  const star = document.createElement('div');
  star.classList.add('shooting-star');
  star.style.top = Math.random()*50+'vh';
  star.style.left = '-100px';
  star.style.animationDuration = (Math.random()*2+1)+'s';
  document.body.appendChild(star);

  setTimeout(()=>{star.remove();},2000);
}

setInterval(createShootingStar,2000);
